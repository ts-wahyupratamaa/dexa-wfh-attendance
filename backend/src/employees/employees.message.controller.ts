import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { EMPLOYEE_PATTERNS } from '../common/microservice/patterns';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { ListEmployeesDto } from './dto/list-employees.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';
import { EmployeesService } from './employees.service';

@Controller()
export class EmployeesMessageController {
  constructor(private readonly employeesService: EmployeesService) {}

  @MessagePattern(EMPLOYEE_PATTERNS.LIST)
  findAll(@Payload() query: ListEmployeesDto) {
    return this.employeesService.findAll(query);
  }

  @MessagePattern(EMPLOYEE_PATTERNS.CREATE)
  create(@Payload() dto: CreateEmployeeDto) {
    return this.employeesService.create(dto);
  }

  @MessagePattern(EMPLOYEE_PATTERNS.FIND_ONE)
  findOne(@Payload() payload: { id: string }) {
    return this.employeesService.findOne(payload.id);
  }

  @MessagePattern(EMPLOYEE_PATTERNS.UPDATE)
  update(@Payload() payload: { id: string; dto: UpdateEmployeeDto }) {
    return this.employeesService.update(payload.id, payload.dto);
  }

  @MessagePattern(EMPLOYEE_PATTERNS.REMOVE)
  remove(@Payload() payload: { id: string }) {
    return this.employeesService.hardDelete(payload.id);
  }
}
