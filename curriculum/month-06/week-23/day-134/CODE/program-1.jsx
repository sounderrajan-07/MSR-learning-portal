import { lazy, Suspense } from 'react';
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
// Wrap in <Suspense fallback={<PageLoader />}><AdminDashboard /></Suspense>
