import { z } from "zod";

export const idParamSchema = z.object({
  params: z.object({
    id: z.string().uuid()
  }),
  query: z.object({}).passthrough(),
  body: z.object({}).passthrough()
});

export const emptySchema = z.object({
  params: z.object({}).passthrough(),
  query: z.object({}).passthrough(),
  body: z.object({}).passthrough()
});

export const optionalDate = z
  .string()
  .datetime()
  .optional()
  .nullable()
  .transform((value) => (value ? new Date(value) : null));
