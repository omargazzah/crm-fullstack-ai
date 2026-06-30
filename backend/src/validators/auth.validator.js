import { z } from "zod";

const password = z.string().min(8, "Password must contain at least 8 characters");

export const registerSchema = z.object({
  params: z.object({}).passthrough(),
  query: z.object({}).passthrough(),
  body: z.object({
    name: z.string().min(2),
    email: z.string().email(),
    password,
    role: z.enum(["ADMIN", "SALES"]).optional()
  })
});

export const loginSchema = z.object({
  params: z.object({}).passthrough(),
  query: z.object({}).passthrough(),
  body: z.object({
    email: z.string().email(),
    password
  })
});
