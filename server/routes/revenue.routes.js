import { Router } from 'express';
import { protect, authorize } from '../middleware/auth.middleware.js';
import {
  validateCoupon,
  createPaymentOrder,
  verifyPaymentOrder,
  adminRecordManualPayment,
  adminListPayments,
  adminRefundPayment,
  adminListCoupons,
  adminCreateCoupon,
  adminToggleCoupon,
  downloadInvoicePdf,
} from '../controllers/revenue.controller.js';

const router = Router();

// Public/Student payment & invoice endpoints
router.post('/payments/validate-coupon', protect, validateCoupon);
router.post('/payments/create-order', protect, createPaymentOrder);
router.post('/payments/verify', protect, verifyPaymentOrder);
router.get('/payments/invoices/:invoiceNumber/pdf', downloadInvoicePdf);

// Admin revenue & coupon management
router.get('/admin/payments', protect, authorize('admin'), adminListPayments);
router.post('/admin/payments/manual', protect, authorize('admin'), adminRecordManualPayment);
router.post('/admin/payments/:id/refund', protect, authorize('admin'), adminRefundPayment);
router.get('/admin/coupons', protect, authorize('admin'), adminListCoupons);
router.post('/admin/coupons', protect, authorize('admin'), adminCreateCoupon);
router.patch('/admin/coupons/:id/toggle', protect, authorize('admin'), adminToggleCoupon);

export default router;
