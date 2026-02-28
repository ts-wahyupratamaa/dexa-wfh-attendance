import {
  Injectable,
  InternalServerErrorException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtTokenService } from '../common/auth/jwt-token.service';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtTokenService: JwtTokenService,
  ) {}

  private async bcryptCompare(password: string, hash: string): Promise<boolean> {
    try {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const bcrypt = require('bcrypt');
      return await bcrypt.compare(password, hash);
    } catch {
      throw new InternalServerErrorException(
        'bcrypt package is required. Install with: npm install bcrypt',
      );
    }
  }

  async login(email: string, password: string) {
    const db = this.prisma as any;
    const normalizedEmail = email.trim().toLowerCase();

    const user = await db.user.findFirst({
      where: {
        email: normalizedEmail,
        deletedAt: null,
        isActive: true,
      },
      select: {
        id: true,
        email: true,
        passwordHash: true,
        role: true,
        employeeId: true,
      },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isValid = await this.bcryptCompare(password, user.passwordHash);
    if (!isValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const accessToken = this.jwtTokenService.sign({
      sub: user.id,
      role: user.role,
      employeeId: user.employeeId ?? null,
    });

    return {
      message: 'Login success',
      data: {
        accessToken,
        user: {
          id: user.id,
          email: user.email,
          role: user.role,
          employeeId: user.employeeId,
        },
      },
    };
  }
}
