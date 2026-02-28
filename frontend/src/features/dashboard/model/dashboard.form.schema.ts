import { z } from 'zod';

export const newEmployeeFormSchema = z.object({
  name: z.string().trim().min(1, 'Nama karyawan wajib diisi.'),
  email: z
    .string()
    .trim()
    .email('Format email tidak valid.')
    .or(z.literal('')),
  password: z
    .string()
    .trim()
    .min(1, 'Password wajib diisi.')
    .min(8, 'Password minimal 8 karakter.'),
  employeeCode: z.string(),
  department: z.string(),
  position: z.string(),
  status: z.enum(['ACTIVE', 'INACTIVE']),
});
