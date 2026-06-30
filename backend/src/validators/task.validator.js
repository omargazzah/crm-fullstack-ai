import { z } from "zod";

import { optionalDate } from "./shared.validator.js";

const paramsWithId = z.object({ id: z.string().uuid() });
const taskBody = z.object({
  title: z.string().min(1),
  description: z.string().optional().nullable(),
  dueDate: optionalDate,
  status: z.enum(["TODO", "IN_PROGRESS", "DONE"]).optional(),
  priority: z.enum(["LOW", "MEDIUM", "HIGH"]).optional(),
  assignedToId: z.string().uuid()
});

export const listTasksSchema = z.object({
  params: z.object({}).passthrough(),
  query: z.object({
    status: z.enum(["TODO", "IN_PROGRESS", "DONE"]).optional(),
    assignedToId: z.string().uuid().optional()
  }),
  body: z.object({}).passthrough()
});

export const taskSchema = z.object({
  params: z.object({}).passthrough(),
  query: z.object({}).passthrough(),
  body: taskBody
});

export const updateTaskSchema = z.object({
  params: paramsWithId,
  query: z.object({}).passthrough(),
  body: taskBody
});
