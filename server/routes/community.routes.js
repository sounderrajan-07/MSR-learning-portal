import { Router } from 'express';
import { protect, authorize, requireEnrollment } from '../middleware/auth.middleware.js';
import {
  askAiAssistant,
  globalSearch,
  getLessonDoubts,
  createLessonDoubt,
  adminListDoubts,
  adminReplyDoubt,
  adminCreateAnnouncement,
  adminListBatches,
  adminCreateBatch,
  adminGetSettingsAndLogs,
  adminUpdateSettings,
  adminExportBackup,
  getStudentLiveClasses,
  adminMarkAttendance,
  adminGetBatchAttendance,
} from '../controllers/community.controller.js';

const router = Router();

// Student features
router.post('/ai/assistant', protect, askAiAssistant);
router.get('/search', protect, globalSearch);
router.get('/courses/:courseId/lessons/:lessonId/doubts', protect, requireEnrollment('courseId'), getLessonDoubts);
router.post('/courses/:courseId/lessons/:lessonId/doubts', protect, requireEnrollment('courseId'), createLessonDoubt);
router.get('/student/live-classes', protect, getStudentLiveClasses);

// Admin operations
router.get('/admin/doubts', protect, authorize('admin'), adminListDoubts);
router.post('/admin/doubts/:doubtId/reply', protect, authorize('admin'), adminReplyDoubt);
router.post('/admin/announcements', protect, authorize('admin'), adminCreateAnnouncement);
router.get('/admin/batches', protect, authorize('admin'), adminListBatches);
router.post('/admin/batches', protect, authorize('admin'), adminCreateBatch);
router.get('/admin/settings-logs', protect, authorize('admin'), adminGetSettingsAndLogs);
router.put('/admin/settings', protect, authorize('admin'), adminUpdateSettings);
router.get('/admin/backup', protect, authorize('admin'), adminExportBackup);
router.post('/admin/attendance', protect, authorize('admin'), adminMarkAttendance);
router.get('/admin/attendance/:batchId', protect, authorize('admin'), adminGetBatchAttendance);

export default router;
