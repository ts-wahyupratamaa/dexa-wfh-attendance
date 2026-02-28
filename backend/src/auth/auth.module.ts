import { Module } from '@nestjs/common';
import { ClientsModule } from '@nestjs/microservices';
import { AuthController } from './auth.controller';
import { AuthMessageController } from './auth.message.controller';
import { AuthService } from './auth.service';
import { JwtTokenService } from '../common/auth/jwt-token.service';
import {
  AUTH_MS_PORT,
  createTcpClientOptions,
} from '../common/microservice/client.config';
import { AUTH_MS_CLIENT } from '../common/microservice/client.tokens';

@Module({
  imports: [
    ClientsModule.register([
      createTcpClientOptions(AUTH_MS_CLIENT, AUTH_MS_PORT),
    ]),
  ],
  controllers: [AuthController, AuthMessageController],
  providers: [AuthService, JwtTokenService],
  exports: [JwtTokenService],
})
export class AuthModule {}
