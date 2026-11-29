import { Suspense, lazy, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useThemeStore } from './store/themeStore';
import { useAuthStore } from './store/authStore';
import { ProtectedRoute } from './components/auth/ProtectedRoute';

// Eagerly load core routes for instant 0ms navigation
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
import ResetPasswordPage from './pages/auth/ResetPasswordPage';
import VerifyCertificatePage from './pages/VerifyCertificatePage';
import PublicPortfolioPage from './pages/PublicPortfolioPage';
import NotFoundPage from './pages/NotFoundPage';

import StudentLayout from './layouts/StudentLayout';
import DashboardPage from './pages/student/DashboardPage';
import MyCoursesPage from './pages/student/MyCoursesPage';
import CourseRoadmapPage from './pages/student/CourseRoadmapPage';
import ProfilePage from './pages/student/ProfilePage';

// Lazy-load heavy editor, markdown, and admin modules
const LessonViewerPage = lazy(() => import('./pages/student/LessonViewerPage'));
const PlaygroundPage = lazy(() => import('./pages/student/PlaygroundPage'));
const ProblemsPage = lazy(() => import('./pages/student/ProblemsPage'));
const QuizzesPage = lazy(() => import('./pages/student/QuizzesPage'));
const AssignmentsPage = lazy(() => import('./pages/student/AssignmentsPage'));
const AchievementsPage = lazy(() => import('./pages/student/AchievementsPage'));

const AdminLayout = lazy(() => import('./layouts/AdminLayout'));
const AdminDashboardPage = lazy(() => import('./pages/admin/AdminDashboardPage'));
const AdminStudentsPage = lazy(() => import('./pages/admin/AdminStudentsPage'));
const AdminCoursesPage = lazy(() => import('./pages/admin/AdminCoursesPage'));
const AdminCourseBuilderPage = lazy(() => import('./pages/admin/AdminCourseBuilderPage'));
const AdminSubmissionsPage = lazy(() => import('./pages/admin/AdminSubmissionsPage'));
const AdminRevenuePage = lazy(() => import('./pages/admin/AdminRevenuePage'));
const AdminOperationsPage = lazy(() => import('./pages/admin/AdminOperationsPage'));

function FastFallback() {
  return (
    <div className="min-h-[60dvh] flex items-center justify-center">
      <div className="w-7 h-7 border-3 border-blue-600 border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

export default function App() {
  const initTheme = useThemeStore((s) => s.initTheme);
  const fetchMe = useAuthStore((s) => s.fetchMe);

  useEffect(() => {
    initTheme();
    fetchMe();
  }, [initTheme, fetchMe]);

  return (
    <>
      <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
      <Suspense fallback={<FastFallback />}>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/verify/:verificationId" element={<VerifyCertificatePage />} />
          <Route path="/u/:studentId" element={<PublicPortfolioPage />} />

          {/* Student Portal Routes */}
          <Route element={<ProtectedRoute allowedRoles={['student', 'admin']} />}>
            <Route path="/student" element={<StudentLayout />}>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<DashboardPage />} />
              <Route path="courses" element={<MyCoursesPage />} />
              <Route path="courses/:courseId" element={<CourseRoadmapPage />} />
              <Route path="courses/:courseId/lessons/:lessonId" element={<LessonViewerPage />} />
              <Route path="courses/:courseId/problems" element={<ProblemsPage />} />
              <Route path="courses/:courseId/quizzes" element={<QuizzesPage />} />
              <Route path="playground" element={<PlaygroundPage />} />
              <Route path="assignments" element={<AssignmentsPage />} />
              <Route path="achievements" element={<AchievementsPage />} />
              <Route path="profile" element={<ProfilePage />} />
            </Route>
          </Route>

          {/* Admin Panel Routes */}
          <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboardPage />} />
              <Route path="students" element={<AdminStudentsPage />} />
              <Route path="courses" element={<AdminCoursesPage />} />
              <Route path="courses/new/builder" element={<AdminCourseBuilderPage />} />
              <Route path="courses/:courseId/builder" element={<AdminCourseBuilderPage />} />
              <Route path="submissions" element={<AdminSubmissionsPage />} />
              <Route path="revenue" element={<AdminRevenuePage />} />
              <Route path="operations" element={<AdminOperationsPage />} />
              <Route path="profile" element={<ProfilePage />} />
            </Route>
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </>
  );
}
