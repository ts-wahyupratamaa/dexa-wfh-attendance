import { z } from 'zod';

export const apiEnvelopeSchema = <T extends z.ZodTypeAny>(dataSchema: T) =>
  z.object({
    message: z.string(),
    data: dataSchema,
    meta: z.unknown().nullable(),
  });
