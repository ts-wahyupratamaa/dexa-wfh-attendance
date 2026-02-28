import { Module } from '@nestjs/common';
import { ClientsModule } from '@nestjs/microservices';
import { JwtTokenService } from '../common/auth/jwt-token.service';
import { RolesGuard } from '../common/auth/roles.guard';
import {
  ATTENDANCE_MS_PORT,
  createTcpClientOptions,
} from '../common/microservice/client.config';
import { ATTENDANCE_MS_CLIENT } from '../common/microservice/client.tokens';
import { AttendanceController } from './attendance.controller';
import { AttendanceMessageController } from './attendance.message.controller';
import { AttendanceService } from './attendance.service';

@Module({
  imports: [
    ClientsModule.register([
      createTcpClientOptions(ATTENDANCE_MS_CLIENT, ATTENDANCE_MS_PORT),
    ]),
  ],
  controllers: [AttendanceController, AttendanceMessageController],
  providers: [AttendanceService, RolesGuard, JwtTokenService],
})
export class AttendanceModule {}
