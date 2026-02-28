import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { authApi } from '@/features/auth/api/auth.api';
import { userSchema } from '@/features/auth/model/auth.schema';
import { loginFormSchema, type LoginFormValues } from '@/features/auth/model/auth-form.schema';
import { AuthPageShell } from '@/features/auth/ui/AuthPageShell';
import type { AuthFormValues } from '@/features/auth/ui/AuthForm';
import { parseWithSchema } from '@/lib/zod-parse';
import { useAuth } from '@/features/auth/session/use-auth';
import { apiEnvelopeSchema } from '@/lib/api-envelope.schema';
import { setAccessToken } from '@/features/auth/session/storage';

const loginEnvelopeSchema = apiEnvelopeSchema(
  z.object({
    accessToken: z.string().min(1),
    user: userSchema,
  }),
);

export function AuthPage() {
  const { setUser } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (data: AuthFormValues) => {
    setError(null);
    try {
      const res = await authApi.login(data as LoginFormValues);
      const envelope = parseWithSchema(loginEnvelopeSchema, res.data);

      setAccessToken(envelope.data.accessToken);
      setUser(envelope.data.user);
      navigate('/dashboard', { replace: true });
    } catch {
      setError('Email atau password salah');
    }
  };

  return (
    <AuthPageShell
      title='Masuk ke Aplikasi Absensi'
      subtitle='Gunakan akun yang dibuat oleh admin HRD.'
      schema={loginFormSchema}
      submitLabel='Masuk'
      pendingLabel='Masuk...'
      submitError={error}
      onSubmit={onSubmit}
    />
  );
}
