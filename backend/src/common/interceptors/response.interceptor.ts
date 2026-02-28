import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';

type HandlerResult = {
  message?: string;
  data?: unknown;
  meta?: unknown;
};

@Injectable()
export class ResponseInterceptor implements NestInterceptor {
  intercept(_context: ExecutionContext, next: CallHandler): Observable<unknown> {
    return next.handle().pipe(
      map((raw: unknown) => {
        if (
          raw &&
          typeof raw === 'object' &&
          !Array.isArray(raw) &&
          ('data' in (raw as Record<string, unknown>) ||
            'message' in (raw as Record<string, unknown>) ||
            'meta' in (raw as Record<string, unknown>))
        ) {
          const normalized = raw as HandlerResult;
          return {
            message: normalized.message ?? 'OK',
            data: normalized.data ?? null,
            meta: normalized.meta ?? null,
          };
        }

        return {
          message: 'OK',
          data: raw ?? null,
          meta: null,
        };
      }),
    );
  }
}
