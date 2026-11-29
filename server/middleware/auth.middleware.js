import { User, Enrollment, Setting } from '../models/index.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { verifyAccessToken } from '../services/token.service.js';

/**
 * Verifies JWT access token, user status, and optional single active session.
 */
export const protect = asyncHandler(async (req, _res, next) => {
  const authHeader = req.headers.authorization;
  const token = authHeader?.startsWith('Bearer ') ? authHeader.split(' ')[1] : req.cookies?.accessToken;

  if (!token) {
    throw new ApiError(401, 'Authentication required');
  }

  const decoded = verifyAccessToken(token);
  const user = await User.findById(decoded.sub).select('+activeSessionId');

  if (!user) {
    throw new ApiError(401, 'User no longer exists');
  }

  if (user.status === 'suspended' || user.status === 'dropped') {
    throw new ApiError(403, `Account is ${user.status}. Contact administrator.`);
  }

  if (user.status === 'pending_approval') {
    throw new ApiError(403, 'Account is pending administrator approval.');
  }

  const platformSettings = await Setting.findOne({ key: 'platform' }).lean();
  if (platformSettings?.singleActiveSession && user.activeSessionId && decoded.sid !== user.activeSessionId) {
    throw new ApiError(401, 'Session expired because you logged in from another device.');
  }

  req.user = user;
  req.sessionId = decoded.sid;
  next();
});

/**
 * Restricts route access to specific roles ('admin', 'student').
 */
export const authorize = (...roles) => (req, _res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return next(new ApiError(403, 'You do not have permission to perform this action'));
  }
  next();
};

/**
 * Backend enrollment guard: ensures a student has an active, non-expired enrollment
 * for the requested course. Admins bypass this check.
 */
export const requireEnrollment = (courseIdParam = 'courseId') =>
  asyncHandler(async (req, _res, next) => {
    if (req.user.role === 'admin') {
      return next();
    }

    const courseId = req.params[courseIdParam] || req.body?.courseId || req.query?.courseId;
    if (!courseId) {
      throw new ApiError(400, 'Course ID is required to verify enrollment');
    }

    const enrollment = await Enrollment.findOne({
      student: req.user._id,
      course: courseId,
      status: { $in: ['active', 'completed'] },
    }).lean();

    if (!enrollment) {
      throw new ApiError(403, 'Access denied: You are not enrolled in this course');
    }

    if (enrollment.expiresAt && new Date(enrollment.expiresAt) < new Date()) {
      throw new ApiError(403, 'Access denied: Your enrollment for this course has expired');
    }

    req.enrollment = enrollment;
    next();
  });
