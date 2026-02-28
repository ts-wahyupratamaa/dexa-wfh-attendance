import 'dotenv/config';
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { Transport } from '@nestjs/microservices';
import { existsSync, mkdirSync } from 'fs';
import {
  ATTENDANCE_MS_PORT,
  AUTH_MS_PORT,
  EMPLOYEE_MS_PORT,
} from './common/microservice/client.config';
import { ResponseInterceptor } from './common/interceptors/response.interceptor';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';

async function bootstrap() {
  const uploadDir = process.env.UPLOAD_DIR || 'uploads';
  if (!existsSync(uploadDir)) {
    mkdirSync(uploadDir, { recursive: true });
  }

  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: process.env.CORS_ORIGIN || true,
    credentials: true,
  });
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );
  app.useGlobalFilters(new HttpExceptionFilter());
  app.useGlobalInterceptors(new ResponseInterceptor());

  const host = process.env.MS_HOST || '127.0.0.1';
  app.connectMicroservice(
    {
      transport: Transport.TCP,
      options: { host, port: AUTH_MS_PORT },
    },
    { inheritAppConfig: true },
  );
  app.connectMicroservice(
    {
      transport: Transport.TCP,
      options: { host, port: EMPLOYEE_MS_PORT },
    },
    { inheritAppConfig: true },
  );
  app.connectMicroservice(
    {
      transport: Transport.TCP,
      options: { host, port: ATTENDANCE_MS_PORT },
    },
    { inheritAppConfig: true },
  );

  await app.startAllMicroservices();
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
