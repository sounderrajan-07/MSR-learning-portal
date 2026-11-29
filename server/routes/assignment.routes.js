import { Router } from 'express';
import {
  getMyAssignments,
  submitAssignment,
  gradeAssignmentSubmission,
} from '../controllers/assignment.controller.js';
import { protect, authorize, requireEnrollment } from '../middleware/auth.middleware.js';
import { upload } from '../config/upload.js';

const router = Router();

router.get('/assignments/my', protect, getMyAssignments);
router.post(
  '/courses/:courseId/assignments/:assignmentId/submit',
  protect,
  requireEnrollment('courseId'),
  upload.single('file'),
  submitAssignment
);

router.post('/admin/submissions/:submissionId/grade', protect, authorize('admin'), gradeAssignmentSubmission);

export default router;
