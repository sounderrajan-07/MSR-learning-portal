import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, enum: ['student', 'admin'], default: 'student', index: true },
    status: {
      type: String,
      enum: ['active', 'suspended', 'completed', 'dropped', 'pending_approval'],
      default: 'active',
      index: true,
    },
    avatar: { type: String, default: '' },
    phone: { type: String, default: '' },
    bio: { type: String, default: '', maxlength: 500 },
    college: { type: String, default: '' },
    skills: [{ type: String, trim: true }],
    socialLinks: {
      github: { type: String, default: '' },
      linkedin: { type: String, default: '' },
      portfolio: { type: String, default: '' },
    },
    xp: { type: Number, default: 0, min: 0 },
    level: { type: Number, default: 1, min: 1 },
    leaderboardOptIn: { type: Boolean, default: true },
    dailyGoalMinutes: { type: Number, default: 60 },
    notificationPreferences: {
      emailReminders: { type: Boolean, default: true },
      streakWarnings: { type: Boolean, default: true },
      announcements: { type: Boolean, default: true },
      gradingUpdates: { type: Boolean, default: true },
    },
    // Security & Session tracking
    activeSessionId: { type: String, default: null, select: false },
    refreshTokenHash: { type: String, default: null, select: false },
    failedLoginAttempts: { type: Number, default: 0, select: false },
    lockUntil: { type: Date, default: null, select: false },
    resetPasswordTokenHash: { type: String, default: null, select: false },
    resetPasswordExpiresAt: { type: Date, default: null, select: false },
    lastLoginAt: { type: Date, default: null },
  },
  { timestamps: true }
);

userSchema.index({ xp: -1, leaderboardOptIn: 1 });

userSchema.methods.comparePassword = async function (plainPassword) {
  return bcrypt.compare(plainPassword, this.passwordHash);
};

userSchema.methods.isLocked = function () {
  return Boolean(this.lockUntil && this.lockUntil > new Date());
};

export const User = mongoose.model('User', userSchema);
