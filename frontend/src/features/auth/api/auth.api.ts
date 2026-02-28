import type { LoginFormValues } from '@/features/auth/model/auth-form.schema';
import { http } from '@/lib/http';

export const authApi = {
  login: (payload: LoginFormValues) => http.post('/auth/login', payload),
};
