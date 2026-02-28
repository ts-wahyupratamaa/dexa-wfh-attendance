import { apiEnvelopeSchema } from '@/lib/api-envelope.schema';
import {
  attendanceSchema,
  attendancesListSchema,
  employeeSchema,
  employeesListSchema,
} from '@/entities/workforce/model/workforce.schema';

export const dashboardAttendanceEnvelopeSchema = apiEnvelopeSchema(attendanceSchema);
export const dashboardAttendancesEnvelopeSchema =
  apiEnvelopeSchema(attendancesListSchema);
export const dashboardEmployeesEnvelopeSchema = apiEnvelopeSchema(employeesListSchema);
export const dashboardEmployeeEnvelopeSchema = apiEnvelopeSchema(employeeSchema);
