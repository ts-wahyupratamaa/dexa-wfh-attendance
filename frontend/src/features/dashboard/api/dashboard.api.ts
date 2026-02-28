import { attendanceApi, type AttendanceListParams } from '@/api/attendance';
import { employeesApi } from '@/api/employees';

type EmployeePayload = {
  name: string;
  email?: string;
  password: string;
  employeeCode?: string;
  department?: string;
  position?: string;
  status: 'ACTIVE' | 'INACTIVE';
};

export const dashboardApi = {
  checkIn: (payload: FormData) => attendanceApi.checkIn(payload),
  checkOut: (payload: FormData) => attendanceApi.checkOut(payload),
  listMineAttendances: (params: AttendanceListParams) => attendanceApi.listMine(params),
  listMonitoringAttendances: (params: AttendanceListParams) =>
    attendanceApi.listAll(params),
  getAttendanceById: (id: string) => attendanceApi.getById(id),
  listEmployees: (params: { page?: number; limit?: number }) => employeesApi.list(params),
  createEmployee: (payload: EmployeePayload) => employeesApi.create(payload),
  updateEmployee: (
    id: string,
    payload: { status: 'ACTIVE' | 'INACTIVE' },
  ) => employeesApi.update(id, payload),
  deleteEmployee: (id: string) => employeesApi.remove(id),
};
