import mongoose from 'mongoose';

const progressSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
    completedLessons: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Lesson' }],
    solvedProblems: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Problem' }],
    bookmarks: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Lesson' }],
    personalNotes: [
      {
        lesson: { type: mongoose.Schema.Types.ObjectId, ref: 'Lesson' },
        content: { type: String, default: '' },
        updatedAt: { type: Date, default: Date.now },
      },
    ],
    lastAccessedLesson: { type: mongoose.Schema.Types.ObjectId, ref: 'Lesson', default: null },
    studyTimeMinutes: { type: Number, default: 0 },
    completionPercent: { type: Number, default: 0, min: 0, max: 100 },
  },
  { timestamps: true }
);

progressSchema.index({ student: 1, course: 1 }, { unique: true });

export const Progress = mongoose.model('Progress', progressSchema);
