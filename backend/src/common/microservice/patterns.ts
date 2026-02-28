export const AUTH_PATTERNS = {
  LOGIN: 'auth.login',
} as const;

export const EMPLOYEE_PATTERNS = {
  LIST: 'employees.list',
  CREATE: 'employees.create',
  FIND_ONE: 'employees.findOne',
  UPDATE: 'employees.update',
  REMOVE: 'employees.remove',
} as const;

export const ATTENDANCE_PATTERNS = {
  CHECK_IN: 'attendance.checkIn',
  CHECK_OUT: 'attendance.checkOut',
  MONITORING: 'attendance.monitoring',
  LIST_MINE: 'attendance.listMine',
  FIND_ONE_MONITORING: 'attendance.findOneMonitoring',
} as const;
