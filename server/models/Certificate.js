import mongoose from 'mongoose';

const certificateSchema = new mongoose.Schema(
  {
    verificationId: { type: String, required: true, unique: true, trim: true },
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true, index: true },
    issuedAt: { type: Date, default: Date.now },
    status: { type: String, enum: ['valid', 'revoked'], default: 'valid' },
    revokedReason: { type: String, default: '' },
  },
  { timestamps: true }
);

certificateSchema.index({ student: 1, course: 1 }, { unique: true });

export const Certificate = mongoose.model('Certificate', certificateSchema);
