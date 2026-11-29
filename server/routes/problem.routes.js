import { Router } from 'express';
import {
  runPlaygroundCode,
  getCourseProblems,
  getProblemDetail,
  submitProblem,
  getCourseQuizzes,
  submitQuiz,
} from '../controllers/problem.controller.js';
import { protect, requireEnrollment } from '../middleware/auth.middleware.js';

const router = Router();

// Standalone Coding Playground execution
router.post('/playground/run', protect, runPlaygroundCode);

// Course-scoped Problems & Quizzes (Enrollment required)
router.get('/courses/:courseId/problems', protect, requireEnrollment('courseId'), getCourseProblems);
router.get('/courses/:courseId/problems/:problemId', protect, requireEnrollment('courseId'), getProblemDetail);
router.post('/courses/:courseId/problems/:problemId/submit', protect, requireEnrollment('courseId'), submitProblem);

router.get('/courses/:courseId/quizzes', protect, requireEnrollment('courseId'), getCourseQuizzes);
router.post('/courses/:courseId/quizzes/:quizId/submit', protect, requireEnrollment('courseId'), submitQuiz);

export default router;
