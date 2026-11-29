import mongoose from 'mongoose';

const batchSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true, index: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, default: null },
    scheduleText: { type: String, default: 'Mon - Fri, 7:00 PM IST' },
    liveClassLink: { type: String, default: '' },
    students: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Batch = mongoose.model('Batch', batchSchema);
