import crypto from 'crypto';
import { Payment, Coupon, Invoice, Course, User, Enrollment, ActivityLog } from '../models/index.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { generateInvoicePDF } from '../services/invoice.service.js';
import { env } from '../config/env.js';

async function issueInvoiceForPayment(payment) {
  const existing = await Invoice.findOne({ payment: payment._id });
  if (existing) return existing;

  const invoiceNumber = `INV-${new Date().getFullYear()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
  return Invoice.create({
    invoiceNumber,
    payment: payment._id,
    student: payment.student,
    course: payment.course,
    amount: payment.finalAmount,
    taxAmount: 0,
    totalAmount: payment.finalAmount,
  });
}

export const validateCoupon = asyncHandler(async (req, res) => {
  const { code, courseId } = req.body;
  const coupon = await Coupon.findOne({ code: String(code).toUpperCase().trim(), isActive: true }).lean();
  if (!coupon) throw new ApiError(404, 'Invalid or inactive coupon code');
  if (coupon.expiresAt && new Date(coupon.expiresAt) < new Date()) {
    throw new ApiError(400, 'Coupon has expired');
  }
  if (coupon.maxUses && coupon.usedCount >= coupon.maxUses) {
    throw new ApiError(400, 'Coupon usage limit reached');
  }
  if (coupon.applicableCourses?.length > 0 && courseId && !coupon.applicableCourses.some((id) => String(id) === courseId)) {
    throw new ApiError(400, 'Coupon is not valid for this course');
  }

  res.status(200).json(new ApiResponse(200, { coupon }, 'Coupon is valid'));
});

export const createPaymentOrder = asyncHandler(async (req, res) => {
  const { courseId, couponCode = '' } = req.body;
  const course = await Course.findById(courseId).lean();
  if (!course) throw new ApiError(404, 'Course not found');

  const baseAmount = course.discountPrice ?? course.price;
  let discountAmount = 0;

  if (couponCode) {
    const coupon = await Coupon.findOne({ code: couponCode.toUpperCase().trim(), isActive: true });
    if (coupon && (!coupon.expiresAt || coupon.expiresAt > new Date()) && (!coupon.maxUses || coupon.usedCount < coupon.maxUses)) {
      discountAmount =
        coupon.discountType === 'percentage'
          ? Math.round((baseAmount * coupon.discountValue) / 100)
          : coupon.discountValue;
    }
  }

  const finalAmount = Math.max(0, baseAmount - discountAmount);
  const razorpayOrderId = `order_${env.paymentMode}_${crypto.randomBytes(6).toString('hex')}`;

  const payment = await Payment.create({
    student: req.user._id,
    course: courseId,
    amount: baseAmount,
    discountAmount,
    finalAmount,
    couponCode: couponCode.toUpperCase().trim(),
    mode: env.paymentMode === 'razorpay' ? 'razorpay' : 'mock',
    status: 'pending',
    razorpayOrderId,
  });

  res.status(201).json(
    new ApiResponse(201, { payment, orderId: razorpayOrderId, mode: env.paymentMode }, 'Payment order created')
  );
});

export const verifyPaymentOrder = asyncHandler(async (req, res) => {
  const { orderId, paymentId = `pay_mock_${Date.now()}` } = req.body;
  const payment = await Payment.findOne({ razorpayOrderId: orderId });
  if (!payment) throw new ApiError(404, 'Order not found');

  payment.status = 'paid';
  payment.razorpayPaymentId = paymentId;
  await payment.save();

  if (payment.couponCode) {
    await Coupon.findOneAndUpdate({ code: payment.couponCode }, { $inc: { usedCount: 1 } });
  }

  await Enrollment.findOneAndUpdate(
    { student: payment.student, course: payment.course },
    { student: payment.student, course: payment.course, status: 'active' },
    { upsert: true }
  );

  const invoice = await issueInvoiceForPayment(payment);
  res.status(200).json(new ApiResponse(200, { payment, invoice }, 'Payment verified and enrolled'));
});

export const adminRecordManualPayment = asyncHandler(async (req, res) => {
  const {
    studentId,
    courseId,
    amount,
    mode = 'upi',
    installmentNumber = 1,
    totalInstallments = 1,
    pendingDueAmount = 0,
    notes = '',
  } = req.body;

  const [student, course] = await Promise.all([User.findById(studentId).lean(), Course.findById(courseId).lean()]);
  if (!student || !course) throw new ApiError(404, 'Student or course not found');

  const payment = await Payment.create({
    student: studentId,
    course: courseId,
    amount: Number(amount),
    discountAmount: 0,
    finalAmount: Number(amount),
    mode,
    status: Number(pendingDueAmount) > 0 ? 'partial' : 'paid',
    installmentNumber: Number(installmentNumber),
    totalInstallments: Number(totalInstallments),
    pendingDueAmount: Number(pendingDueAmount),
    notes,
    recordedBy: req.user._id,
  });

  await Enrollment.findOneAndUpdate(
    { student: studentId, course: courseId },
    { student: studentId, course: courseId, status: 'active', enrolledBy: req.user._id },
    { upsert: true }
  );

  const invoice = await issueInvoiceForPayment(payment);
  await ActivityLog.create({ user: req.user._id, action: 'ADMIN_RECORD_PAYMENT', entityType: 'Payment', entityId: payment._id });

  res.status(201).json(new ApiResponse(201, { payment, invoice }, 'Manual payment recorded'));
});

export const adminListPayments = asyncHandler(async (_req, res) => {
  const payments = await Payment.find()
    .populate('student', 'name email')
    .populate('course', 'title')
    .sort({ createdAt: -1 })
    .lean();

  const invoices = await Invoice.find().lean();
  const invMap = new Map(invoices.map((i) => [String(i.payment), i.invoiceNumber]));

  const enriched = payments.map((p) => ({
    ...p,
    invoiceNumber: invMap.get(String(p._id)) || null,
  }));

  const totalCollected = payments
    .filter((p) => p.status === 'paid' || p.status === 'partial')
    .reduce((sum, p) => sum + (p.finalAmount || 0), 0);
  const totalPendingDues = payments.reduce((sum, p) => sum + (p.pendingDueAmount || 0), 0);

  res.status(200).json(new ApiResponse(200, { payments: enriched, totalCollected, totalPendingDues }, 'Payments fetched'));
});

export const adminRefundPayment = asyncHandler(async (req, res) => {
  const payment = await Payment.findByIdAndUpdate(
    req.params.id,
    { status: 'refunded' },
    { returnDocument: 'after' }
  );
  if (!payment) throw new ApiError(404, 'Payment not found');
  await ActivityLog.create({ user: req.user._id, action: 'ADMIN_REFUND_PAYMENT', entityType: 'Payment', entityId: payment._id });
  res.status(200).json(new ApiResponse(200, { payment }, 'Payment marked as refunded'));
});

export const adminListCoupons = asyncHandler(async (_req, res) => {
  const coupons = await Coupon.find().sort({ createdAt: -1 }).lean();
  res.status(200).json(new ApiResponse(200, { coupons }, 'Coupons fetched'));
});

export const adminCreateCoupon = asyncHandler(async (req, res) => {
  const { code, discountType = 'percentage', discountValue, maxUses = null, expiresAt = null } = req.body;
  const coupon = await Coupon.create({
    code: code.toUpperCase().trim(),
    discountType,
    discountValue: Number(discountValue),
    maxUses: maxUses ? Number(maxUses) : null,
    expiresAt: expiresAt ? new Date(expiresAt) : null,
  });
  res.status(201).json(new ApiResponse(201, { coupon }, 'Coupon created'));
});

export const adminToggleCoupon = asyncHandler(async (req, res) => {
  const coupon = await Coupon.findById(req.params.id);
  if (!coupon) throw new ApiError(404, 'Coupon not found');
  coupon.isActive = !coupon.isActive;
  await coupon.save();
  res.status(200).json(new ApiResponse(200, { coupon }, 'Coupon updated'));
});

export const downloadInvoicePdf = asyncHandler(async (req, res) => {
  const invoice = await Invoice.findOne({ invoiceNumber: req.params.invoiceNumber })
    .populate('student', 'name email')
    .populate('course', 'title')
    .populate('payment', 'mode')
    .lean();

  if (!invoice) throw new ApiError(404, 'Invoice not found');

  const pdfBuffer = await generateInvoicePDF({
    invoiceNumber: invoice.invoiceNumber,
    studentName: invoice.student?.name || 'Student',
    studentEmail: invoice.student?.email || '',
    courseTitle: invoice.course?.title || 'Course',
    amount: invoice.amount,
    taxAmount: invoice.taxAmount,
    totalAmount: invoice.totalAmount,
    mode: invoice.payment?.mode || 'mock',
    issuedAt: invoice.issuedAt,
  });

  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="${invoice.invoiceNumber}.pdf"`);
  res.send(pdfBuffer);
});
