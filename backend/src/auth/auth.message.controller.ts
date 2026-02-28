import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { AUTH_PATTERNS } from '../common/microservice/patterns';
import { AuthService } from './auth.service';

type LoginMessagePayload = {
  email: string;
  password: string;
};

@Controller()
export class AuthMessageController {
  constructor(private readonly authService: AuthService) {}

  @MessagePattern(AUTH_PATTERNS.LOGIN)
  login(@Payload() payload: LoginMessagePayload) {
    return this.authService.login(payload.email, payload.password);
  }
}
