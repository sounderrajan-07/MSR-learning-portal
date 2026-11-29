import mongoose from 'mongoose';

const badgeSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true, uppercase: true, trim: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    icon: { type: String, default: 'award' },
    category: { type: String, enum: ['streak', 'problem', 'lesson', 'course', 'special'], default: 'special' },
    xpBonus: { type: Number, default: 50 },
    earnedBy: [
      {
        student: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        earnedAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

export const Badge = mongoose.model('Badge', badgeSchema);
