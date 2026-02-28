import { http } from '@/api/http';

export type AttendanceListParams = {
  page?: number;
  limit?: number;
  from?: string;
  to?: string;
  employeeId?: string;
  department?: string;
};

export const attendanceApi = {
  checkIn: (payload: FormData) =>
    http.post('/attendances/check-in', payload, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  checkOut: (payload: FormData) =>
    http.post('/attendances/check-out', payload, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  listMine: (params: AttendanceListParams) => http.get('/attendances/me', { params }),
  listAll: (params: AttendanceListParams) => http.get('/attendances', { params }),
  getById: (id: string) => http.get(`/attendances/${id}`),
};
