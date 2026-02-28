import type { ReactElement } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/features/auth';

function AuthLoadingState() {
  return (
    <div className="min-h-screen bg-neutral-100 px-6 py-10 text-neutral-900">
      <div className="mx-auto max-w-5xl text-sm font-medium">Memuat...</div>
    </div>
  );
}

export function RequireAuth({ children }: { children: ReactElement }) {
  const { user, loading } = useAuth();

  if (loading) return <AuthLoadingState />;
  if (!user) return <Navigate to="/login" replace />;

  return children;
}

export function PublicOnly({ children }: { children: ReactElement }) {
  const { user, loading } = useAuth();

  if (loading) return <AuthLoadingState />;
  if (user) return <Navigate to="/dashboard" replace />;

  return children;
}

export function AuthAwareFallback() {
  const { user, loading } = useAuth();

  if (loading) return <AuthLoadingState />;
  return <Navigate to={user ? '/dashboard' : '/'} replace />;
}
