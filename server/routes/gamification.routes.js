import { Router } from 'express';
import {
  getGamificationSummary,
  buyStreakFreeze,
  claimCertificate,
  verifyCertificate,
  downloadCertificatePdf,
} from '../controllers/gamification.controller.js';
import { protect, requireEnrollment } from '../middleware/auth.middleware.js';

const router = Router();

// Public certificate verification & PDF download
router.get('/certificates/verify/:verificationId', verifyCertificate);
router.get('/certificates/:verificationId/pdf', downloadCertificatePdf);

router.get('/gamification/summary', protect, getGamificationSummary);
router.post('/gamification/buy-freeze', protect, buyStreakFreeze);
router.post('/courses/:courseId/certificate/claim', protect, requireEnrollment('courseId'), claimCertificate);

export default router;
