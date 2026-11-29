import mongoose from 'mongoose';

const quizSchema = new mongoose.Schema(
  {
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true, index: true },
    module: { type: mongoose.Schema.Types.ObjectId, ref: 'Module', required: true, index: true },
    title: { type: String, required: true, trim: true },
    guidance: { type: String, default: '' },
    durationMinutes: { type: Number, default: 15 },
    passingScorePercent: { type: Number, default: 60 },
    questions: [
      {
        question: { type: String, required: true },
        options: [{ type: String, required: true }],
        correctIndex: { type: Number, required: true },
        hint: { type: String, default: '' },
        explanation: { type: String, default: '' },
      },
    ],
  },
  { timestamps: true }
);

export const Quiz = mongoose.model('Quiz', quizSchema);
