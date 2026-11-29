import mongoose from 'mongoose';

const moduleSchema = new mongoose.Schema(
  {
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true, index: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    order: { type: Number, required: true, default: 1 },
    weekNumber: { type: Number, default: 1 },
    estimatedHours: { type: Number, default: 4 },
  },
  { timestamps: true }
);

moduleSchema.index({ course: 1, order: 1 });

export const Module = mongoose.model('Module', moduleSchema);
