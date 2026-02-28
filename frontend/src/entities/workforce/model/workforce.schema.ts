import { z } from 'zod';

export const employeeSchema = z.object({
  id: z.string(),
  employeeCode: z.string(),
  name: z.string(),
  email: z.string(),
  department: z.string(),
  position: z.string(),
  status: z.union([z.literal('ACTIVE'), z.literal('INACTIVE')]),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const employeesListSchema = z.object({
  data: z.array(employeeSchema),
  meta: z.object({
    page: z.number(),
    limit: z.number(),
    total: z.number(),
    totalPages: z.number(),
  }),
});

export const attendanceSchema = z.object({
  id: z.string(),
  employeeId: z.string(),
  date: z.string(),
  checkInAt: z.string().nullable(),
  checkOutAt: z.string().nullable(),
  checkInPhotoUrl: z.string().nullable(),
  checkOutPhotoUrl: z.string().nullable(),
  checkInNote: z.string().nullable(),
  checkOutNote: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
  employee: z
    .object({
      id: z.string(),
      fullName: z.string(),
    })
    .optional(),
});

export const attendancesListSchema = z.object({
  data: z.array(attendanceSchema),
  meta: z.object({
    page: z.number(),
    limit: z.number(),
    total: z.number(),
    totalPages: z.number(),
  }),
});

export type Employee = z.infer<typeof employeeSchema>;
export type Attendance = z.infer<typeof attendanceSchema>;
