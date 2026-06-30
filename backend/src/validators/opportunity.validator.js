import { z } from "zod";

import { optionalDate } from "./shared.validator.js";

const paramsWithId = z.object({ id: z.string().uuid() });
const opportunityBody = z.object({
  title: z.string().min(1),
  estimatedAmount: z.coerce.number().nonnegative(),
  status: z.enum(["NEW", "DISCUSSION", "PROPOSAL_SENT", "WON", "LOST"]).optional(),
  expectedCloseDate: optionalDate,
  contactId: z.string().uuid().optional().nullable(),
  companyId: z.string().uuid().optional().nullable()
});

export const listOpportunitiesSchema = z.object({
  params: z.object({}).passthrough(),
  query: z.object({
    status: z.enum(["NEW", "DISCUSSION", "PROPOSAL_SENT", "WON", "LOST"]).optional()
  }),
  body: z.object({}).passthrough()
});

export const opportunitySchema = z.object({
  params: z.object({}).passthrough(),
  query: z.object({}).passthrough(),
  body: opportunityBody
});

export const updateOpportunitySchema = z.object({
  params: paramsWithId,
  query: z.object({}).passthrough(),
  body: opportunityBody
});
