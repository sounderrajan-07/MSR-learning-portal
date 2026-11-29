import mongoose from 'mongoose';

const assignmentSubmissionSchema = new mongoose.Schema(
  {
    assignment: { type: mongoose.Schema.Types.ObjectId, ref: 'Assignment', required: true, index: true },
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true, index: true },
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    fileUrl: { type: String, default: '' },
    fileName: { type: String, default: '' },
    githubUrl: { type: String, default: '' },
    liveDemoUrl: { type: String, default: '' },
    textAnswer: { type: String, default: '' },
    description: { type: String, default: '' },
    status: {
      type: String,
      enum: ['pending', 'submitted', 'late', 'graded', 'resubmission_requested'],
      default: 'submitted',
      index: true,
    },
    isLate: { type: Boolean, default: false },
    marks: { type: Number, default: null },
    rubricScores: [
      {
        criterion: String,
        score: Number,
      },
    ],
    feedback: { type: String, default: '' },
    gradedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    gradedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

assignmentSubmissionSchema.index({ assignment: 1, student: 1 }, { unique: true });

export const AssignmentSubmission = mongoose.model('AssignmentSubmission', assignmentSubmissionSchema);
