import { Body, Controller, Inject, Post } from '@nestjs/common';
import type { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { AUTH_PATTERNS } from '../common/microservice/patterns';
import { AUTH_MS_CLIENT } from '../common/microservice/client.tokens';
import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
  constructor(
    @Inject(AUTH_MS_CLIENT) private readonly authClient: ClientProxy,
  ) {}

  @Post('login')
  async login(@Body() dto: LoginDto) {
    return firstValueFrom(
      this.authClient.send(AUTH_PATTERNS.LOGIN, {
        email: dto.email,
        password: dto.password,
      }),
    );
  }
}
