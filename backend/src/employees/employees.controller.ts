import {
  Body,
  Controller,
  Delete,
  Get,
  Inject,
  Param,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import type { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { JwtAuthGuard } from '../common/auth/jwt-auth.guard';
import { EMPLOYEE_MS_CLIENT } from '../common/microservice/client.tokens';
import { EMPLOYEE_PATTERNS } from '../common/microservice/patterns';
import { Roles } from '../common/auth/roles.decorator';
import { RolesGuard } from '../common/auth/roles.guard';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { ListEmployeesDto } from './dto/list-employees.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';

@Controller('employees')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('HR_ADMIN')
export class EmployeesController {
  constructor(
    @Inject(EMPLOYEE_MS_CLIENT) private readonly employeesClient: ClientProxy,
  ) {}

  @Get()
  async findAll(@Query() query: ListEmployeesDto) {
    return firstValueFrom(this.employeesClient.send(EMPLOYEE_PATTERNS.LIST, query));
  }

  @Post()
  async create(@Body() dto: CreateEmployeeDto) {
    return firstValueFrom(this.employeesClient.send(EMPLOYEE_PATTERNS.CREATE, dto));
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return firstValueFrom(
      this.employeesClient.send(EMPLOYEE_PATTERNS.FIND_ONE, { id }),
    );
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateEmployeeDto) {
    return firstValueFrom(
      this.employeesClient.send(EMPLOYEE_PATTERNS.UPDATE, { id, dto }),
    );
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return firstValueFrom(
      this.employeesClient.send(EMPLOYEE_PATTERNS.REMOVE, { id }),
    );
  }
}
