import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { ATTENDANCE_PATTERNS } from '../common/microservice/patterns';
import { ListAttendancesDto } from './dto/list-attendances.dto';
import { AttendanceService } from './attendance.service';

type CheckInMessagePayload = {
  employeeId: string;
  note?: string;
  photoUrl: string;
};

type CheckOutMessagePayload = {
  employeeId: string;
  note?: string;
  photoUrl: string;
};

@Controller()
export class AttendanceMessageController {
  constructor(private readonly attendanceService: AttendanceService) {}

  @MessagePattern(ATTENDANCE_PATTERNS.CHECK_IN)
  checkIn(@Payload() payload: CheckInMessagePayload) {
    return this.attendanceService.checkIn(payload);
  }

  @MessagePattern(ATTENDANCE_PATTERNS.CHECK_OUT)
  checkOut(@Payload() payload: CheckOutMessagePayload) {
    return this.attendanceService.checkOut(payload);
  }

  @MessagePattern(ATTENDANCE_PATTERNS.MONITORING)
  monitoring(@Payload() query: ListAttendancesDto) {
    return this.attendanceService.monitoring(query);
  }

  @MessagePattern(ATTENDANCE_PATTERNS.LIST_MINE)
  listMine(@Payload() payload: { employeeId: string; query: ListAttendancesDto }) {
    return this.attendanceService.listMine(payload.employeeId, payload.query);
  }

  @MessagePattern(ATTENDANCE_PATTERNS.FIND_ONE_MONITORING)
  findOneForMonitoring(@Payload() payload: { id: string }) {
    return this.attendanceService.findOneForMonitoring(payload.id);
  }
}
