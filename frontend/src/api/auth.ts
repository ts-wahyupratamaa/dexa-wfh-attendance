import { http } from '@/api/http';
import type { LoginFormValues } from '@/features/auth/model/auth-form.schema';

export const authApi = {
  login: (payload: LoginFormValues) => http.post('/auth/login', payload),
};
