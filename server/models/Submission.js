import mongoose from 'mongoose';

const submissionSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true, index: true },
    problem: { type: mongoose.Schema.Types.ObjectId, ref: 'Problem', required: true, index: true },
    language: { type: String, default: 'javascript' },
    code: { type: String, default: '' },
    selectedOptionIndex: { type: Number, default: null },
    shortAnswerText: { type: String, default: '' },
    status: {
      type: String,
      enum: ['accepted', 'wrong_answer', 'runtime_error', 'time_limit_exceeded', 'attempted'],
      default: 'attempted',
    },
    passedTestCases: { type: Number, default: 0 },
    totalTestCases: { type: Number, default: 0 },
    executionTimeMs: { type: Number, default: 0 },
    stdout: { type: String, default: '' },
    stderr: { type: String, default: '' },
  },
  { timestamps: true }
);

submissionSchema.index({ student: 1, problem: 1, createdAt: -1 });

export const Submission = mongoose.model('Submission', submissionSchema);
