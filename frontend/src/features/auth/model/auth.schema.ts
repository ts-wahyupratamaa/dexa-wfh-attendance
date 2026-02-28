import { z } from 'zod';

export const userRoleSchema = z.union([z.literal('EMPLOYEE'), z.literal('HR_ADMIN')]);

export const userSchema = z.object({
  id: z.string().min(1),
  email: z.string().email(),
  role: userRoleSchema,
  employeeId: z.string().nullable(),
});

export type UserRole = z.infer<typeof userRoleSchema>;
export type User = z.infer<typeof userSchema>;
