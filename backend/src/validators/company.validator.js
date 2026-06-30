import { z } from "zod";

const paramsWithId = z.object({ id: z.string().uuid() });
const companyBody = z.object({
  name: z.string().min(1),
  industry: z.string().optional().nullable(),
  address: z.string().optional().nullable(),
  phone: z.string().optional().nullable(),
  website: z.string().url().optional().nullable()
});

export const listCompaniesSchema = z.object({
  params: z.object({}).passthrough(),
  query: z.object({ search: z.string().optional() }),
  body: z.object({}).passthrough()
});

export const companySchema = z.object({
  params: z.object({}).passthrough(),
  query: z.object({}).passthrough(),
  body: companyBody
});

export const updateCompanySchema = z.object({
  params: paramsWithId,
  query: z.object({}).passthrough(),
  body: companyBody
});
