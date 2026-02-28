export type DashboardView = 'dashboard' | 'employees' | 'monitoring';

export type NewEmployeeForm = {
  name: string;
  email: string;
  password: string;
  employeeCode: string;
  department: string;
  position: string;
  status: 'ACTIVE' | 'INACTIVE';
};
