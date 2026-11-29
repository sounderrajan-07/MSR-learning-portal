import mongoose from 'mongoose';

const testCaseSchema = new mongoose.Schema(
  {
    input: { type: String, default: '' },
    expectedOutput: { type: String, required: true },
    isHidden: { type: Boolean, default: false },
  },
  { _id: false }
);

const problemSchema = new mongoose.Schema(
  {
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true, index: true },
    module: { type: mongoose.Schema.Types.ObjectId, ref: 'Module', default: null },
    lesson: { type: mongoose.Schema.Types.ObjectId, ref: 'Lesson', default: null },
    title: { type: String, required: true, trim: true },
    type: { type: String, enum: ['coding', 'mcq', 'short_answer'], default: 'coding', index: true },
    difficulty: { type: String, enum: ['easy', 'medium', 'hard'], default: 'easy', index: true },
    tags: [{ type: String, trim: true }],
    description: { type: String, required: true },
    examples: [
      {
        input: String,
        output: String,
        explanation: String,
      },
    ],
    constraints: [{ type: String }],
    hints: [{ type: String }],
    // Coding specific
    supportedLanguages: {
      type: [String],
      default: ['javascript', 'python', 'c', 'cpp'],
    },
    starterCode: {
      javascript: { type: String, default: '' },
      python: { type: String, default: '' },
      c: { type: String, default: '' },
      cpp: { type: String, default: '' },
    },
    testCases: [testCaseSchema],
    // MCQ specific
    options: [{ type: String }],
    correctOptionIndex: { type: Number, default: null },
    // Short answer specific
    expectedKeywords: [{ type: String }],
    // Solution
    solutionExplanation: { type: String, default: '' },
    solutionCode: {
      javascript: { type: String, default: '' },
      python: { type: String, default: '' },
      c: { type: String, default: '' },
      cpp: { type: String, default: '' },
    },
    xpReward: { type: Number, default: 50 },
    order: { type: Number, default: 1 },
  },
  { timestamps: true }
);

problemSchema.index({ course: 1, difficulty: 1 });
problemSchema.index({ title: 'text', description: 'text' });

export const Problem = mongoose.model('Problem', problemSchema);
