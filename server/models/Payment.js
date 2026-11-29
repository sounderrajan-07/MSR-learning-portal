import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true, index: true },
    amount: { type: Number, required: true, min: 0 },
    discountAmount: { type: Number, default: 0 },
    finalAmount: { type: Number, required: true, min: 0 },
    currency: { type: String, default: 'INR' },
    couponCode: { type: String, default: '' },
    mode: { type: String, enum: ['razorpay', 'mock', 'cash', 'upi', 'bank_transfer'], default: 'mock' },
    status: { type: String, enum: ['pending', 'paid', 'failed', 'refunded', 'partial'], default: 'pending', index: true },
    razorpayOrderId: { type: String, default: '' },
    razorpayPaymentId: { type: String, default: '' },
    installmentNumber: { type: Number, default: 1 },
    totalInstallments: { type: Number, default: 1 },
    pendingDueAmount: { type: Number, default: 0 },
    notes: { type: String, default: '' },
    recordedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  },
  { timestamps: true }
);

paymentSchema.index({ createdAt: -1 });

export const Payment = mongoose.model('Payment', paymentSchema);
