import { Router } from 'express';
import { protect, authorize } from '../middleware/auth.middleware.js';
import {
  getAdminOverview,
  listStudents,
  createStudent,
  updateStudent,
  deleteStudent,
  bulkImportStudents,
  enrollStudent,
  unenrollStudent,
  resetStudentPassword,
} from '../controllers/admin.controller.js';
import {
  adminListCourses,
  adminGetCourseFull,
  adminCreateCourse,
  adminUpdateCourse,
  adminDuplicateCourse,
  adminDeleteCourse,
  adminAddModule,
  adminUpdateModule,
  adminDeleteModule,
  adminReorderContent,
  adminAddLesson,
  adminUpdateLesson,
  adminDeleteLesson,
  adminAddProblem,
  adminUpdateProblem,
  adminDeleteProblem,
  adminAddQuiz,
  adminUpdateQuiz,
  adminDeleteQuiz,
  adminAddAssignment,
  adminUpdateAssignment,
  adminDeleteAssignment,
  adminListSubmissions,
} from '../controllers/adminCourse.controller.js';

const router = Router();

router.use(protect, authorize('admin'));

router.get('/overview', getAdminOverview);

// Students
router.get('/students', listStudents);
router.post('/students', createStudent);
router.post('/students/bulk-import', bulkImportStudents);
router.put('/students/:id', updateStudent);
router.delete('/students/:id', deleteStudent);
router.post('/students/:id/enroll', enrollStudent);
router.delete('/students/:id/enroll/:courseId', unenrollStudent);
router.post('/students/:id/reset-password', resetStudentPassword);

// Courses & Full-Flow Content Studio
router.get('/courses', adminListCourses);
router.get('/courses/:id/full', adminGetCourseFull);
router.post('/courses', adminCreateCourse);
router.put('/courses/:id', adminUpdateCourse);
router.post('/courses/:id/duplicate', adminDuplicateCourse);
router.delete('/courses/:id', adminDeleteCourse);
router.put('/courses/:id/reorder', adminReorderContent);

// Modules
router.post('/courses/:id/modules', adminAddModule);
router.put('/modules/:moduleId', adminUpdateModule);
router.delete('/modules/:moduleId', adminDeleteModule);

// Lessons (Daily Notes)
router.post('/courses/:id/lessons', adminAddLesson);
router.put('/lessons/:lessonId', adminUpdateLesson);
router.delete('/lessons/:lessonId', adminDeleteLesson);

// Problems
router.post('/courses/:id/problems', adminAddProblem);
router.put('/problems/:problemId', adminUpdateProblem);
router.delete('/problems/:problemId', adminDeleteProblem);

// Quizzes
router.post('/courses/:id/quizzes', adminAddQuiz);
router.put('/quizzes/:quizId', adminUpdateQuiz);
router.delete('/quizzes/:quizId', adminDeleteQuiz);

// Assignments & Final Project
router.post('/courses/:id/assignments', adminAddAssignment);
router.put('/assignments/:assignmentId', adminUpdateAssignment);
router.delete('/assignments/:assignmentId', adminDeleteAssignment);

// Submissions Queue
router.get('/submissions', adminListSubmissions);

export default router;
