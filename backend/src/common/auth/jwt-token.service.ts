import { Injectable, UnauthorizedException } from '@nestjs/common';
import { createHmac, timingSafeEqual } from 'crypto';
import { AuthUser, UserRole } from './auth-user.interface';

type JwtPayloadInput = {
  sub: string;
  role: UserRole;
  employeeId: string | null;
};

function base64UrlEncode(value: Buffer | string): string {
  return Buffer.from(value)
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

function base64UrlDecode(value: string): Buffer {
  const base64 = value.replace(/-/g, '+').replace(/_/g, '/');
  const pad = base64.length % 4;
  const normalized = pad ? base64 + '='.repeat(4 - pad) : base64;
  return Buffer.from(normalized, 'base64');
}

@Injectable()
export class JwtTokenService {
  private readonly issuer = 'wfh-backend';
  private readonly expiresInSeconds = Number(process.env.JWT_EXPIRES_IN_SECONDS || 86400);

  private getSecret(): string {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
      throw new Error('JWT_SECRET is not configured');
    }
    return secret;
  }

  sign(payload: JwtPayloadInput): string {
    const now = Math.floor(Date.now() / 1000);
    const body: AuthUser = {
      ...payload,
      iat: now,
      exp: now + this.expiresInSeconds,
    };

    const header = { alg: 'HS256', typ: 'JWT', iss: this.issuer };
    const encodedHeader = base64UrlEncode(JSON.stringify(header));
    const encodedPayload = base64UrlEncode(JSON.stringify(body));
    const toSign = `${encodedHeader}.${encodedPayload}`;
    const signature = base64UrlEncode(
      createHmac('sha256', this.getSecret()).update(toSign).digest(),
    );

    return `${toSign}.${signature}`;
  }

  verify(token: string): AuthUser {
    const parts = token.split('.');
    if (parts.length !== 3) {
      throw new UnauthorizedException('Invalid token format');
    }

    const [encodedHeader, encodedPayload, receivedSignature] = parts;
    const toSign = `${encodedHeader}.${encodedPayload}`;
    const expectedSignature = base64UrlEncode(
      createHmac('sha256', this.getSecret()).update(toSign).digest(),
    );

    const expectedBuf = Buffer.from(expectedSignature);
    const receivedBuf = Buffer.from(receivedSignature);
    if (
      expectedBuf.length !== receivedBuf.length ||
      !timingSafeEqual(expectedBuf, receivedBuf)
    ) {
      throw new UnauthorizedException('Invalid token signature');
    }

    let payload: AuthUser;
    try {
      payload = JSON.parse(base64UrlDecode(encodedPayload).toString('utf8'));
    } catch {
      throw new UnauthorizedException('Invalid token payload');
    }

    const now = Math.floor(Date.now() / 1000);
    if (!payload?.exp || payload.exp < now) {
      throw new UnauthorizedException('Token expired');
    }

    return payload;
  }
}
