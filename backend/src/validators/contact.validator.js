import { z } from "zod";

const paramsWithId = z.object({ id: z.string().uuid() });
const contactBody = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email().optional().nullable(),
  phone: z.string().optional().nullable(),
  status: z.enum(["PROSPECT", "CLIENT", "LOST"]).optional(),
  companyId: z.string().uuid().optional().nullable()
});

export const listContactsSchema = z.object({
  params: z.object({}).passthrough(),
  query: z.object({
    search: z.string().optional(),
    status: z.enum(["PROSPECT", "CLIENT", "LOST"]).optional()
  }),
  body: z.object({}).passthrough()
});

export const contactSchema = z.object({
  params: z.object({}).passthrough(),
  query: z.object({}).passthrough(),
  body: contactBody
});

export const updateContactSchema = z.object({
  params: paramsWithId,
  query: z.object({}).passthrough(),
  body: contactBody
});
