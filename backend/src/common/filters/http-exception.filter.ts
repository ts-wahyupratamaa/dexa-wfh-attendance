import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';

type ErrorBody = {
  statusCode?: number;
  message?: string | string[];
  error?: string;
  code?: string;
  details?: unknown;
};

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<{
      status: (statusCode: number) => { json: (body: unknown) => void };
    }>();
    const request = ctx.getRequest<{ url?: string }>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error';
    let errorCode = 'INTERNAL_SERVER_ERROR';
    let details: unknown;

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const body = exception.getResponse() as ErrorBody | string;

      if (typeof body === 'string') {
        message = body;
      } else {
        const maybeMessage = body?.message;
        if (Array.isArray(maybeMessage)) {
          message = maybeMessage.join(', ');
          details = maybeMessage;
          errorCode = 'VALIDATION_ERROR';
        } else if (typeof maybeMessage === 'string') {
          message = maybeMessage;
        }

        if (typeof body?.code === 'string') {
          errorCode = body.code;
        } else if (status === HttpStatus.BAD_REQUEST && Array.isArray(maybeMessage)) {
          errorCode = 'VALIDATION_ERROR';
        } else if (typeof body?.error === 'string') {
          errorCode = body.error
            .replace(/\s+/g, '_')
            .replace(/[^A-Za-z0-9_]/g, '')
            .toUpperCase();
        } else {
          errorCode = `HTTP_${status}`;
        }

        if (body?.details !== undefined) {
          details = body.details;
        }
      }
    }

    response.status(status).json({
      message,
      errorCode,
      details: details ?? null,
      statusCode: status,
      path: request.url ?? null,
      timestamp: new Date().toISOString(),
    });
  }
}
