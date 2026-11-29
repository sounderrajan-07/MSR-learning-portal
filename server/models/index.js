import { createPrismaModel } from './prismaAdapter.js';

export const User = createPrismaModel('User', 'user');
export const Course = createPrismaModel('Course', 'course');
export const Module = createPrismaModel('Module', 'module', { course: 'Course' });
export const Lesson = createPrismaModel('Lesson', 'lesson', { course: 'Course', module: 'Module' });
export const Problem = createPrismaModel('Problem', 'problem', { course: 'Course', module: 'Module', lesson: 'Lesson' });
export const Quiz = createPrismaModel('Quiz', 'quiz', { course: 'Course', module: 'Module' });
export const QuizAttempt = createPrismaModel('QuizAttempt', 'quizAttempt', { quiz: 'Quiz', course: 'Course', student: 'User' });
export const Assignment = createPrismaModel('Assignment', 'assignment', { course: 'Course', module: 'Module' });
export const AssignmentSubmission = createPrismaModel('AssignmentSubmission', 'assignmentSubmission', {
  assignment: 'Assignment',
  course: 'Course',
  student: 'User',
  gradedBy: 'User',
});
export const Enrollment = createPrismaModel('Enrollment', 'enrollment', { student: 'User', course: 'Course', batch: 'Batch', enrolledBy: 'User' });
export const Progress = createPrismaModel('Progress', 'progress', { student: 'User', course: 'Course' });
export const Submission = createPrismaModel('Submission', 'submission', { student: 'User', course: 'Course', problem: 'Problem' });
export const Streak = createPrismaModel('Streak', 'streak', { student: 'User' });
export const Badge = createPrismaModel('Badge', 'badge');
export const Certificate = createPrismaModel('Certificate', 'certificate', { student: 'User', course: 'Course' });
export const Notification = createPrismaModel('Notification', 'notification', { user: 'User' });
export const Announcement = createPrismaModel('Announcement', 'announcement', { course: 'Course', batch: 'Batch', createdBy: 'User' });
export const Doubt = createPrismaModel('Doubt', 'doubt', { student: 'User', course: 'Course', lesson: 'Lesson' });
export const Payment = createPrismaModel('Payment', 'payment', { student: 'User', course: 'Course', recordedBy: 'User' });
export const Coupon = createPrismaModel('Coupon', 'coupon');
export const Invoice = createPrismaModel('Invoice', 'invoice', { payment: 'Payment', student: 'User', course: 'Course' });
export const Batch = createPrismaModel('Batch', 'batch', { course: 'Course' });
export const Attendance = createPrismaModel('Attendance', 'attendance', { batch: 'Batch', markedBy: 'User' });
export const ActivityLog = createPrismaModel('ActivityLog', 'activityLog', { user: 'User' });
export const Setting = createPrismaModel('Setting', 'setting');
