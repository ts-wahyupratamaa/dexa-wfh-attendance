import type { ClientProviderOptions } from '@nestjs/microservices';
import { Transport } from '@nestjs/microservices';

const host = process.env.MS_HOST || '127.0.0.1';

export function createTcpClientOptions(
  name: string,
  port: number,
): ClientProviderOptions {
  return {
    name,
    transport: Transport.TCP,
    options: {
      host,
      port,
    },
  };
}

export const AUTH_MS_PORT = Number(process.env.AUTH_MS_PORT || 4011);
export const EMPLOYEE_MS_PORT = Number(process.env.EMPLOYEE_MS_PORT || 4012);
export const ATTENDANCE_MS_PORT = Number(process.env.ATTENDANCE_MS_PORT || 4013);
