import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { ListEmployeesDto } from './dto/list-employees.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';

@Injectable()
export class EmployeesService {
  constructor(private readonly prisma: PrismaService) {}

  private mapStatusToActive(status?: 'ACTIVE' | 'INACTIVE') {
    if (!status) return undefined;
    return status === 'ACTIVE';
  }

  private normalizeEmployeeResponse(employee: any) {
    return {
      id: employee.id,
      employeeCode: employee.employeeCode ?? '',
      name: employee.fullName,
      email: employee.user?.email ?? '',
      department: employee.department ?? '',
      position: employee.position ?? '',
      status: employee.isActive ? 'ACTIVE' : 'INACTIVE',
      createdAt: employee.createdAt,
      updatedAt: employee.updatedAt,
    };
  }

  private async bcryptHash(password: string): Promise<string> {
    try {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const bcrypt = require('bcrypt');
      const rounds = Number(process.env.BCRYPT_SALT_ROUNDS || 12);
      return await bcrypt.hash(password, rounds);
    } catch {
      throw new BadRequestException(
        'bcrypt package is required. Install with: npm install bcrypt',
      );
    }
  }

  async findAll(query: ListEmployeesDto) {
    const db = this.prisma as any;
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;
    const skip = (page - 1) * limit;

    const where: any = { deletedAt: null };
    if (query.q) {
      where.OR = [
        { fullName: { contains: query.q, mode: 'insensitive' } },
        { employeeCode: { contains: query.q, mode: 'insensitive' } },
        { user: { email: { contains: query.q, mode: 'insensitive' } } },
      ];
    }

    const [items, total] = await Promise.all([
      db.employee.findMany({
        where,
        skip,
        take: limit,
        include: {
          user: {
            select: {
              id: true,
              email: true,
              role: true,
              isActive: true,
              createdAt: true,
              updatedAt: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
      db.employee.count({ where }),
    ]);

    return {
      data: items.map((item: any) => this.normalizeEmployeeResponse(item)),
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async create(dto: CreateEmployeeDto) {
    const db = this.prisma as any;
    const normalizedEmail = dto.email?.trim().toLowerCase();
    const fullName = dto.name ?? dto.fullName;
    if (!fullName) {
      throw new BadRequestException('name is required');
    }
    const normalizedCode = dto.employeeCode?.trim();
    const isActive =
      this.mapStatusToActive(dto.status) ?? (dto.isActive ?? true);

    if (!dto.password?.trim()) {
      throw new BadRequestException('password is required');
    }

    try {
      const employee = await db.$transaction(async (tx: any) => {
        const created = await tx.employee.create({
          data: {
            fullName,
            employeeCode: normalizedCode || null,
            department: dto.department ?? null,
            position: dto.position ?? null,
            isActive,
          },
        });

        if (normalizedEmail) {
          const passwordHash = await this.bcryptHash(dto.password.trim());
          await tx.user.create({
            data: {
              email: normalizedEmail,
              passwordHash,
              role: 'EMPLOYEE',
              employeeId: created.id,
              isActive,
            },
          });
        }

        return created;
      });

      const withUser = await db.employee.findUnique({
        where: { id: employee.id },
        include: {
          user: {
            select: {
              id: true,
              email: true,
              role: true,
              isActive: true,
              createdAt: true,
              updatedAt: true,
            },
          },
        },
      });

      return {
        message: 'Employee created',
        data: withUser ? this.normalizeEmployeeResponse(withUser) : null,
      };
    } catch (error: any) {
      if (error?.code === 'P2002') {
        throw new ConflictException('Email already in use');
      }
      throw error;
    }
  }

  async findOne(id: string) {
    const db = this.prisma as any;
    const employee = await db.employee.findFirst({
      where: { id, deletedAt: null },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            role: true,
            isActive: true,
            createdAt: true,
            updatedAt: true,
          },
        },
      },
    });
    if (!employee) {
      throw new NotFoundException('Employee not found');
    }

    return { data: this.normalizeEmployeeResponse(employee) };
  }

  async update(id: string, dto: UpdateEmployeeDto) {
    const db = this.prisma as any;
    const existing = await db.employee.findFirst({
      where: { id, deletedAt: null },
      select: { id: true },
    });
    if (!existing) {
      throw new NotFoundException('Employee not found');
    }

    const normalizedEmail = dto.email?.trim().toLowerCase();
    const fullName = dto.name ?? dto.fullName;
    const isActive =
      this.mapStatusToActive(dto.status) ?? dto.isActive;
    const defaultPassword =
      process.env.DEFAULT_EMPLOYEE_PASSWORD || 'emp123';

    try {
      await db.$transaction(async (tx: any) => {
        await tx.employee.update({
          where: { id },
          data: {
            ...(fullName !== undefined ? { fullName } : {}),
            ...(dto.employeeCode !== undefined
              ? { employeeCode: dto.employeeCode.trim() || null }
              : {}),
            ...(dto.department !== undefined ? { department: dto.department } : {}),
            ...(dto.position !== undefined ? { position: dto.position } : {}),
            ...(isActive !== undefined ? { isActive } : {}),
          },
        });

        if (normalizedEmail || dto.password || dto.isActive !== undefined || dto.status) {
          const existingUser = await tx.user.findFirst({
            where: { employeeId: id, deletedAt: null },
            select: { id: true },
          });

          if (!existingUser) {
            if (!normalizedEmail) {
              throw new BadRequestException('email is required to create an account');
            }
            const passwordHash = await this.bcryptHash(
              dto.password ?? defaultPassword,
            );
            await tx.user.create({
              data: {
                email: normalizedEmail,
                passwordHash,
                role: 'EMPLOYEE',
                employeeId: id,
                isActive: isActive ?? true,
              },
            });
          } else {
            const updateData: any = {};
            if (normalizedEmail) {
              updateData.email = normalizedEmail;
            }
            if (dto.password) {
              updateData.passwordHash = await this.bcryptHash(dto.password);
            }
            if (isActive !== undefined) {
              updateData.isActive = isActive;
            }
            if (Object.keys(updateData).length > 0) {
              await tx.user.update({ where: { id: existingUser.id }, data: updateData });
            }
          }
        }
      });

      const employee = await db.employee.findUnique({
        where: { id },
        include: {
          user: {
            select: {
              id: true,
              email: true,
              role: true,
              isActive: true,
              createdAt: true,
              updatedAt: true,
            },
          },
        },
      });

      return {
        message: 'Employee updated',
        data: employee ? this.normalizeEmployeeResponse(employee) : null,
      };
    } catch (error: any) {
      if (error?.code === 'P2002') {
        throw new ConflictException('Email already in use');
      }
      throw error;
    }
  }

  async hardDelete(id: string) {
    const db = this.prisma as any;
    const existing = await db.employee.findFirst({
      where: { id, deletedAt: null },
      select: { id: true },
    });
    if (!existing) {
      throw new NotFoundException('Employee not found');
    }

    await db.$transaction(async (tx: any) => {
      await tx.attendance.deleteMany({ where: { employeeId: id } });
      await tx.user.deleteMany({ where: { employeeId: id } });
      await tx.employee.delete({ where: { id } });
    });

    return {
      message: 'Employee deleted',
      data: { id },
    };
  }
}
