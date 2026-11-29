import mongoose from 'mongoose';

const quizAttemptSchema = new mongoose.Schema(
  {
    quiz: { type: mongoose.Schema.Types.ObjectId, ref: 'Quiz', required: true, index: true },
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    answers: [{ type: Number }],
    score: { type: Number, required: true },
    totalQuestions: { type: Number, required: true },
    percent: { type: Number, required: true },
    passed: { type: Boolean, default: false },
  },
  { timestamps: true }
);

quizAttemptSchema.index({ student: 1, quiz: 1, createdAt: -1 });

export const QuizAttempt = mongoose.model('QuizAttempt', quizAttemptSchema);
