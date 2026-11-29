import { Router } from 'express';
import {
  getPublicCatalog,
  getMyCourses,
  getCourseContent,
  getLessonDetail,
  toggleLessonComplete,
  toggleLessonBookmark,
  savePersonalNote,
  downloadLessonPdf,
  downloadLessonPptx,
} from '../controllers/course.controller.js';
import { protect, requireEnrollment } from '../middleware/auth.middleware.js';

const router = Router();

router.get('/catalog', getPublicCatalog);
router.get('/my-courses', protect, getMyCourses);

router.get('/:courseId/content', protect, requireEnrollment('courseId'), getCourseContent);
router.get('/:courseId/lessons/:lessonId', protect, requireEnrollment('courseId'), getLessonDetail);
router.get('/:courseId/lessons/:lessonId/pdf', protect, requireEnrollment('courseId'), downloadLessonPdf);
router.get('/:courseId/lessons/:lessonId/pptx', protect, requireEnrollment('courseId'), downloadLessonPptx);
router.post('/:courseId/lessons/:lessonId/complete', protect, requireEnrollment('courseId'), toggleLessonComplete);
router.post('/:courseId/lessons/:lessonId/bookmark', protect, requireEnrollment('courseId'), toggleLessonBookmark);
router.put('/:courseId/lessons/:lessonId/notes', protect, requireEnrollment('courseId'), savePersonalNote);

export default router;
