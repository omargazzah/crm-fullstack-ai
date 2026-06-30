import { z } from "zod";

const paramsWithId = z.object({ id: z.string().uuid() });
const noteBody = z
  .object({
    content: z.string().min(1),
    contactId: z.string().uuid().optional().nullable(),
    opportunityId: z.string().uuid().optional().nullable()
  })
  .refine((data) => data.contactId || data.opportunityId, {
    message: "A note must be linked to a contact or an opportunity"
  });

export const listNotesSchema = z.object({
  params: z.object({}).passthrough(),
  query: z.object({
    contactId: z.string().uuid().optional(),
    opportunityId: z.string().uuid().optional()
  }),
  body: z.object({}).passthrough()
});

export const noteSchema = z.object({
  params: z.object({}).passthrough(),
  query: z.object({}).passthrough(),
  body: noteBody
});

export const updateNoteSchema = z.object({
  params: paramsWithId,
  query: z.object({}).passthrough(),
  body: noteBody
});
