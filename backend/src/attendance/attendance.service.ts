import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ListAttendancesDto } from './dto/list-attendances.dto';

type CheckInParams = {
  employeeId: string;
  note?: string;
  photoUrl: string;
};

type CheckOutParams = {
  employeeId: string;
  note?: string;
  photoUrl: string;
};

@Injectable()
export class AttendanceService {
  constructor(private readonly prisma: PrismaService) {}

  private toStartOfServerDay(now: Date): Date {
    const date = new Date(now);
    date.setHours(0, 0, 0, 0);
    return date;
  }

  private toEndOfServerDay(dateString: string): Date {
    const date = new Date(dateString);
    date.setHours(23, 59, 59, 999);
    return date;
  }

  async checkIn(params: CheckInParams) {
    const db = this.prisma as any;
    const now = new Date();

    const employee = await db.employee.findFirst({
      where: { id: params.employeeId, deletedAt: null, isActive: true },
      select: { id: true },
    });
    if (!employee) {
      throw new NotFoundException('Employee not found or inactive');
    }

    return await db.attendance.create({
      data: {
        employeeId: params.employeeId,
        date: now,
        checkInAt: now,
        checkInPhotoUrl: params.photoUrl,
        checkInNote: params.note,
      },
    });
  }

  async checkOut(params: CheckOutParams) {
    const db = this.prisma as any;
    const now = new Date();

    const attendance = await db.attendance.findFirst({
      where: {
        employeeId: params.employeeId,
        checkInAt: { not: null },
        checkOutAt: null,
      },
      orderBy: [{ checkInAt: 'desc' }, { createdAt: 'desc' }],
    });

    if (!attendance || !attendance.checkInAt) {
      throw new BadRequestException('Check-in does not exist');
    }

    if (attendance.checkOutAt) {
      throw new ConflictException('Check-out already submitted');
    }

    return db.attendance.update({
      where: { id: attendance.id },
      data: {
        checkOutAt: now,
        checkOutPhotoUrl: params.photoUrl,
        checkOutNote: params.note,
      },
    });
  }

  async monitoring(query: ListAttendancesDto) {
    const db = this.prisma as any;
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;
    const skip = (page - 1) * limit;

    const where: any = {
      employee: {
        deletedAt: null,
      },
    };

    if (query.employeeId) {
      where.employeeId = query.employeeId;
    }

    if (query.department) {
      where.employee = {
        ...(where.employee ?? {}),
        department: query.department,
      };
    }

    if (query.from || query.to) {
      where.date = {};
      if (query.from) {
        where.date.gte = new Date(query.from);
      }
      if (query.to) {
        where.date.lte = this.toEndOfServerDay(query.to);
      }
    }

    const [items, total] = await Promise.all([
      db.attendance.findMany({
        where,
        skip,
        take: limit,
        include: {
          employee: {
            select: {
              id: true,
              fullName: true,
            },
          },
        },
        orderBy: [{ date: 'desc' }, { createdAt: 'desc' }],
      }),
      db.attendance.count({ where }),
    ]);

    return {
      data: items,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async listMine(employeeId: string, query: ListAttendancesDto) {
    const db = this.prisma as any;
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;
    const skip = (page - 1) * limit;

    const where: any = {
      employeeId,
    };

    if (query.from || query.to) {
      where.date = {};
      if (query.from) {
        where.date.gte = new Date(query.from);
      }
      if (query.to) {
        where.date.lte = this.toEndOfServerDay(query.to);
      }
    }

    const [items, total] = await Promise.all([
      db.attendance.findMany({
        where,
        skip,
        take: limit,
        orderBy: [{ date: 'desc' }, { createdAt: 'desc' }],
      }),
      db.attendance.count({ where }),
    ]);

    return {
      data: items,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOneForMonitoring(id: string) {
    const db = this.prisma as any;
    const attendance = await db.attendance.findFirst({
      where: {
        id,
        employee: {
          deletedAt: null,
        },
      },
      include: {
        employee: {
          select: {
            id: true,
            fullName: true,
          },
        },
      },
    });

    if (!attendance) {
      throw new NotFoundException('Attendance not found');
    }

    return { data: attendance };
  }
}
