import mongoose from 'mongoose';

const settingSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, default: 'platform' },
    platformName: { type: String, default: 'MSR Learning Portal' },
    primaryColor: { type: String, default: '#1D4ED8' },
    logoUrl: { type: String, default: '' },
    // 'admin_only' | 'register_with_approval'
    signupMode: { type: String, enum: ['admin_only', 'register_with_approval'], default: 'register_with_approval' },
    singleActiveSession: { type: Boolean, default: false },
    lockSolutionUntilAttempt: { type: Boolean, default: true },
    streakRules: {
      countLessonCompletion: { type: Boolean, default: true },
      countProblemSolved: { type: Boolean, default: true },
      countAssignmentSubmitted: { type: Boolean, default: true },
      timezone: { type: String, default: 'Asia/Kolkata' },
    },
    testimonials: [
      {
        name: String,
        role: String,
        course: String,
        quote: String,
        avatar: String,
      },
    ],
  },
  { timestamps: true }
);

export const Setting = mongoose.model('Setting', settingSchema);
