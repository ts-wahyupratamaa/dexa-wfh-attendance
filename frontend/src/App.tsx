import { useEffect } from 'react';
import { Route, Routes } from 'react-router-dom';
import { useLocation } from 'react-router-dom';

import { AuthPage } from '@/features/auth';
import { AttendancePhotoDetailPage, DashboardPage } from '@/features/dashboard';
import { HomePage } from '@/features/home';
import { AuthAwareFallback, PublicOnly, RequireAuth } from '@/features/auth/router/guards';

export default function App() {
  const location = useLocation();

  useEffect(() => {
    const { pathname } = location;

    if (pathname === '/login') {
      document.title = 'Login | Dexa Attendance';
      return;
    }

    if (pathname.startsWith('/dashboard/monitoring/') && pathname.endsWith('/foto')) {
      document.title = 'Detail Foto Absensi | Dexa Attendance';
      return;
    }

    if (pathname.startsWith('/dashboard')) {
      document.title = 'Dashboard | Dexa Attendance';
      return;
    }

    document.title = 'Home | Dexa Attendance';
  }, [location]);

  return (
    <Routes>
      <Route
        path='/'
        element={
          <PublicOnly>
            <HomePage />
          </PublicOnly>
        }
      />
      <Route
        path='/login'
        element={
          <PublicOnly>
            <AuthPage />
          </PublicOnly>
        }
      />
      <Route
        path='/dashboard'
        element={
          <RequireAuth>
            <DashboardPage />
          </RequireAuth>
        }
      />
      <Route
        path='/dashboard/monitoring/:id/foto'
        element={
          <RequireAuth>
            <AttendancePhotoDetailPage />
          </RequireAuth>
        }
      />
      <Route path='*' element={<AuthAwareFallback />} />
    </Routes>
  );
}
