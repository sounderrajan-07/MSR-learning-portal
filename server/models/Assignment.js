import mongoose from 'mongoose';

const assignmentSchema = new mongoose.Schema(
  {
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true, index: true },
    module: { type: mongoose.Schema.Types.ObjectId, ref: 'Module', default: null },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    guidance: { type: String, default: '' },
    hints: [{ type: String }],
    solutionMarkdown: { type: String, default: '' },
    dueDate: { type: Date, required: true },
    maxMarks: { type: Number, default: 100 },
    allowResubmission: { type: Boolean, default: true },
    isFinalProject: { type: Boolean, default: false },
    milestoneStage: {
      type: String,
      enum: ['homework', 'proposal', 'milestone', 'final'],
      default: 'homework',
    },
    rubric: [
      {
        criterion: String,
        maxPoints: Number,
      },
    ],
    xpReward: { type: Number, default: 100 },
  },
  { timestamps: true }
);

assignmentSchema.index({ course: 1, dueDate: 1 });

export const Assignment = mongoose.model('Assignment', assignmentSchema);
