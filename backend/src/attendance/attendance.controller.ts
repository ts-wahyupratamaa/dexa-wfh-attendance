import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Inject,
  Param,
  ParseFilePipeBuilder,
  Post,
  Query,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import type { ClientProxy } from '@nestjs/microservices';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { firstValueFrom } from 'rxjs';
import { JwtAuthGuard } from '../common/auth/jwt-auth.guard';
import { ATTENDANCE_MS_CLIENT } from '../common/microservice/client.tokens';
import { ATTENDANCE_PATTERNS } from '../common/microservice/patterns';
import { Roles } from '../common/auth/roles.decorator';
import { RolesGuard } from '../common/auth/roles.guard';
import { CheckInDto } from './dto/check-in.dto';
import { CheckOutDto } from './dto/check-out.dto';
import { ListAttendancesDto } from './dto/list-attendances.dto';
import { CurrentEmployeeId } from './current-employee-id.decorator';

function uniqueFilename(
  _req: unknown,
  file: { originalname: string },
  cb: (error: Error | null, filename: string) => void,
) {
  const suffix = `${Date.now()}-${Math.round(Math.random() * 1_000_000_000)}`;
  cb(null, `${suffix}${extname(file.originalname)}`);
}

const uploadDir = process.env.UPLOAD_DIR || 'uploads';

@Controller('attendances')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AttendanceController {
  constructor(
    @Inject(ATTENDANCE_MS_CLIENT) private readonly attendanceClient: ClientProxy,
  ) {}

  @Post('check-in')
  @Roles('EMPLOYEE')
  @UseInterceptors(
    FileInterceptor('photo', {
      storage: diskStorage({
        destination: uploadDir,
        filename: uniqueFilename,
      }),
    }),
  )
  async checkIn(
    @CurrentEmployeeId() employeeId: string | undefined,
    @UploadedFile(
      new ParseFilePipeBuilder()
        .addFileTypeValidator({
          fileType: /image\/(jpeg|jpg|png|webp)/i,
          fallbackToMimetype: true,
        })
        .addMaxSizeValidator({ maxSize: 5 * 1024 * 1024 })
        .build({
          fileIsRequired: true,
          errorHttpStatusCode: 400,
        }),
    )
    photo: any,
    @Body() dto: CheckInDto,
  ) {
    if (!employeeId) {
      throw new BadRequestException('employeeId is required');
    }

    return firstValueFrom(
      this.attendanceClient.send(ATTENDANCE_PATTERNS.CHECK_IN, {
        employeeId,
        note: dto.note,
        photoUrl: `/uploads/${photo.filename}`,
      }),
    );
  }

  @Post('check-out')
  @Roles('EMPLOYEE')
  @UseInterceptors(
    FileInterceptor('photo', {
      storage: diskStorage({
        destination: uploadDir,
        filename: uniqueFilename,
      }),
    }),
  )
  async checkOut(
    @CurrentEmployeeId() employeeId: string | undefined,
    @UploadedFile(
      new ParseFilePipeBuilder()
        .addFileTypeValidator({
          fileType: /image\/(jpeg|jpg|png|webp)/i,
          fallbackToMimetype: true,
        })
        .addMaxSizeValidator({ maxSize: 5 * 1024 * 1024 })
        .build({
          fileIsRequired: true,
          errorHttpStatusCode: 400,
        }),
    )
    photo: any,
    @Body() dto: CheckOutDto,
  ) {
    if (!employeeId) {
      throw new BadRequestException('employeeId is required');
    }

    return firstValueFrom(
      this.attendanceClient.send(ATTENDANCE_PATTERNS.CHECK_OUT, {
        employeeId,
        note: dto.note,
        photoUrl: `/uploads/${photo.filename}`,
      }),
    );
  }

  @Get()
  @Roles('HR_ADMIN')
  async monitoring(@Query() query: ListAttendancesDto) {
    return firstValueFrom(
      this.attendanceClient.send(ATTENDANCE_PATTERNS.MONITORING, query),
    );
  }

  @Get('me')
  @Roles('EMPLOYEE')
  async listMine(
    @CurrentEmployeeId() employeeId: string | undefined,
    @Query() query: ListAttendancesDto,
  ) {
    if (!employeeId) {
      throw new BadRequestException('employeeId is required');
    }
    return firstValueFrom(
      this.attendanceClient.send(ATTENDANCE_PATTERNS.LIST_MINE, {
        employeeId,
        query,
      }),
    );
  }

  @Get(':id')
  @Roles('HR_ADMIN')
  async findOneForMonitoring(@Param('id') id: string) {
    return firstValueFrom(
      this.attendanceClient.send(ATTENDANCE_PATTERNS.FIND_ONE_MONITORING, { id }),
    );
  }
}
