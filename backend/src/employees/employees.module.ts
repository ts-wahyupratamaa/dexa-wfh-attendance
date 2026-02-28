import { Module } from '@nestjs/common';
import { ClientsModule } from '@nestjs/microservices';
import { JwtTokenService } from '../common/auth/jwt-token.service';
import { RolesGuard } from '../common/auth/roles.guard';
import {
  EMPLOYEE_MS_PORT,
  createTcpClientOptions,
} from '../common/microservice/client.config';
import { EMPLOYEE_MS_CLIENT } from '../common/microservice/client.tokens';
import { EmployeesController } from './employees.controller';
import { EmployeesMessageController } from './employees.message.controller';
import { EmployeesService } from './employees.service';

@Module({
  imports: [
    ClientsModule.register([
      createTcpClientOptions(EMPLOYEE_MS_CLIENT, EMPLOYEE_MS_PORT),
    ]),
  ],
  controllers: [EmployeesController, EmployeesMessageController],
  providers: [EmployeesService, RolesGuard, JwtTokenService],
})
export class EmployeesModule {}
