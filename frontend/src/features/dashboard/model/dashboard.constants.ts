import type { NewEmployeeForm } from '@/features/dashboard/types';

export const DEFAULT_DEPARTMENTS = [
  'HR',
  'Finance',
  'IT',
  'Operations',
  'Marketing',
  'Sales',
  'Product',
  'Engineering',
  'Support',
];

export const NEW_EMPLOYEE_FORM_DEFAULTS: NewEmployeeForm = {
  name: '',
  email: '',
  password: '',
  employeeCode: '',
  department: '',
  position: '',
  status: 'ACTIVE',
};
