import { http } from '@/api/http';

export type EmployeeListParams = {
  page?: number;
  limit?: number;
  q?: string;
};

export type EmployeePayload = {
  name: string;
  email?: string;
  password?: string;
  employeeCode?: string;
  department?: string;
  position?: string;
  status: 'ACTIVE' | 'INACTIVE';
};

export const employeesApi = {
  list: (params: EmployeeListParams) => http.get('/employees', { params }),
  create: (payload: EmployeePayload) => http.post('/employees', payload),
  update: (employeeId: string, payload: Partial<EmployeePayload>) =>
    http.put(`/employees/${employeeId}`, payload),
  remove: (employeeId: string) => http.delete(`/employees/${employeeId}`),
};
