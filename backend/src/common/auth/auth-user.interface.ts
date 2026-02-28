export type UserRole = 'EMPLOYEE' | 'HR_ADMIN';

export interface AuthUser {
  sub: string;
  role: UserRole;
  employeeId: string | null;
  iat: number;
  exp: number;
}
