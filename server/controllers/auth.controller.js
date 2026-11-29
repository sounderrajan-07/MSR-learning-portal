import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import { User, Setting, ActivityLog, Streak } from '../models/index.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import {
  generateSessionId,
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
  hashToken,
} from '../services/token.service.js';
import { sendEmail } from '../services/email.service.js';
import { env } from '../config/env.js';

const MAX_FAILED_ATTEMPTS = 5;
const LOCK_DURATION_MS = 15 * 60 * 1000;

function sanitizeUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    status: user.status,
    avatar: user.avatar,
    phone: user.phone,
    bio: user.bio,
    college: user.college,
    skills: user.skills,
    socialLinks: user.socialLinks,
    xp: user.xp,
    level: user.level,
    leaderboardOptIn: user.leaderboardOptIn,
    dailyGoalMinutes: user.dailyGoalMinutes,
    notificationPreferences: user.notificationPreferences,
    lastLoginAt: user.lastLoginAt,
  };
}

function setRefreshCookie(res, refreshToken) {
  res.cookie('refreshToken', refreshToken, {
    httpOnly: true,
    secure: env.nodeEnv === 'production',
    sameSite: env.nodeEnv === 'production' ? 'none' : 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
}

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email: email.toLowerCase() }).select(
    '+passwordHash +failedLoginAttempts +lockUntil +activeSessionId +refreshTokenHash'
  );

  if (!user) {
    throw new ApiError(401, 'Invalid email or password');
  }

  if (user.isLocked()) {
    const minutesLeft = Math.ceil((user.lockUntil - new Date()) / 60000);
    throw new ApiError(423, `Account temporarily locked due to failed logins. Try again in ${minutesLeft} minute(s).`);
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    user.failedLoginAttempts += 1;
    if (user.failedLoginAttempts >= MAX_FAILED_ATTEMPTS) {
      user.lockUntil = new Date(Date.now() + LOCK_DURATION_MS);
    }
    await user.save();
    throw new ApiError(401, 'Invalid email or password');
  }

  if (user.status === 'suspended' || user.status === 'dropped') {
    throw new ApiError(403, `Your account is ${user.status}. Please contact support.`);
  }

  if (user.status === 'pending_approval') {
    throw new ApiError(403, 'Your registration is awaiting administrator approval.');
  }

  const sessionId = generateSessionId();
  const accessToken = signAccessToken(user, sessionId);
  const refreshToken = signRefreshToken(user, sessionId);

  user.failedLoginAttempts = 0;
  user.lockUntil = null;
  user.activeSessionId = sessionId;
  user.refreshTokenHash = hashToken(refreshToken);
  user.lastLoginAt = new Date();
  await user.save();

  await ActivityLog.create({
    user: user._id,
    action: 'USER_LOGIN',
    ipAddress: req.ip,
    userAgent: req.get('user-agent') || '',
  });

  setRefreshCookie(res, refreshToken);
  res.status(200).json(
    new ApiResponse(200, { accessToken, user: sanitizeUser(user) }, 'Login successful')
  );
});

export const register = asyncHandler(async (req, res) => {
  const settings = await Setting.findOne({ key: 'platform' }).lean();
  if (settings?.signupMode === 'admin_only') {
    throw new ApiError(403, 'Self-registration is disabled. Accounts are created by the administrator.');
  }

  const existing = await User.findOne({ email: req.body.email.toLowerCase() }).lean();
  if (existing) {
    throw new ApiError(409, 'An account with this email already exists');
  }

  const passwordHash = await bcrypt.hash(req.body.password, 12);
  const user = await User.create({
    name: req.body.name,
    email: req.body.email.toLowerCase(),
    passwordHash,
    role: 'student',
    status: 'pending_approval',
    phone: req.body.phone || '',
    college: req.body.college || '',
  });

  await Streak.create({ student: user._id });

  res.status(201).json(
    new ApiResponse(
      201,
      { user: sanitizeUser(user) },
      'Registration submitted. An administrator will review and approve your account.'
    )
  );
});

export const refresh = asyncHandler(async (req, res) => {
  const token = req.cookies?.refreshToken || req.body?.refreshToken;
  if (!token) {
    throw new ApiError(401, 'Refresh token missing');
  }

  const decoded = verifyRefreshToken(token);
  const user = await User.findById(decoded.sub).select('+refreshTokenHash +activeSessionId');

  if (!user || user.refreshTokenHash !== hashToken(token)) {
    throw new ApiError(401, 'Invalid refresh token');
  }

  const newAccessToken = signAccessToken(user, decoded.sid);
  const newRefreshToken = signRefreshToken(user, decoded.sid);
  user.refreshTokenHash = hashToken(newRefreshToken);
  await user.save();

  setRefreshCookie(res, newRefreshToken);
  res.status(200).json(new ApiResponse(200, { accessToken: newAccessToken }, 'Token refreshed'));
});

export const logout = asyncHandler(async (req, res) => {
  if (req.user) {
    await User.findByIdAndUpdate(req.user._id, {
      activeSessionId: null,
      refreshTokenHash: null,
    });
  }
  res.clearCookie('refreshToken');
  res.status(200).json(new ApiResponse(200, null, 'Logged out successfully'));
});

export const getMe = asyncHandler(async (req, res) => {
  res.status(200).json(new ApiResponse(200, { user: sanitizeUser(req.user) }, 'Current user fetched'));
});

export const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const user = await User.findById(req.user._id).select('+passwordHash');

  const isMatch = await user.comparePassword(currentPassword);
  if (!isMatch) {
    throw new ApiError(400, 'Current password is incorrect');
  }

  user.passwordHash = await bcrypt.hash(newPassword, 12);
  await user.save();

  res.status(200).json(new ApiResponse(200, null, 'Password updated successfully'));
});

export const forgotPassword = asyncHandler(async (req, res) => {
  const user = await User.findOne({ email: req.body.email.toLowerCase() });
  if (!user) {
    // Do not leak user existence
    return res.status(200).json(
      new ApiResponse(200, null, 'If an account exists for that email, a reset link has been sent.')
    );
  }

  const rawToken = crypto.randomBytes(32).toString('hex');
  user.resetPasswordTokenHash = hashToken(rawToken);
  user.resetPasswordExpiresAt = new Date(Date.now() + 30 * 60 * 1000);
  await user.save();

  const resetUrl = `${env.clientUrl}/reset-password?token=${rawToken}`;
  await sendEmail({
    to: user.email,
    subject: 'MSR Learning Portal — Password Reset',
    text: `Reset your password using this link: ${resetUrl} (valid for 30 minutes).`,
    html: `<p>Click below to reset your MSR Learning Portal password (valid for 30 minutes):</p><p><a href="${resetUrl}">${resetUrl}</a></p>`,
  });

  res.status(200).json(
    new ApiResponse(
      200,
      env.nodeEnv === 'development' ? { devResetToken: rawToken } : null,
      'If an account exists for that email, a reset link has been sent.'
    )
  );
});

export const resetPassword = asyncHandler(async (req, res) => {
  const { token, newPassword } = req.body;
  const user = await User.findOne({
    resetPasswordTokenHash: hashToken(token),
    resetPasswordExpiresAt: { $gt: new Date() },
  }).select('+resetPasswordTokenHash +resetPasswordExpiresAt');

  if (!user) {
    throw new ApiError(400, 'Reset token is invalid or has expired');
  }

  user.passwordHash = await bcrypt.hash(newPassword, 12);
  user.resetPasswordTokenHash = null;
  user.resetPasswordExpiresAt = null;
  user.failedLoginAttempts = 0;
  user.lockUntil = null;
  await user.save();

  res.status(200).json(new ApiResponse(200, null, 'Password has been reset successfully'));
});
