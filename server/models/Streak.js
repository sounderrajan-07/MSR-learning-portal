import mongoose from 'mongoose';

const streakSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    currentStreak: { type: Number, default: 0, min: 0 },
    longestStreak: { type: Number, default: 0, min: 0 },
    lastActiveDate: { type: String, default: null }, // YYYY-MM-DD in Asia/Kolkata
    freezesAvailable: { type: Number, default: 2, min: 0 },
    freezesUsedDates: [{ type: String }],
    activityHistory: [
      {
        date: { type: String, required: true }, // YYYY-MM-DD
        count: { type: Number, default: 1 },
        minutesStudied: { type: Number, default: 0 },
      },
    ],
  },
  { timestamps: true }
);

streakSchema.index({ currentStreak: -1 });

export const Streak = mongoose.model('Streak', streakSchema);
