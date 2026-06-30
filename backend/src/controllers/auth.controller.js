import { prisma } from "../config/prisma.js";
import { createHttpError } from "../utils/httpError.js";
import { signToken } from "../utils/jwt.js";
import { comparePassword, hashPassword } from "../utils/password.js";

const publicUserSelect = {
  id: true,
  name: true,
  email: true,
  role: true,
  createdAt: true,
  updatedAt: true
};

export async function register(req, res, next) {
  try {
    const existingUser = await prisma.user.findUnique({ where: { email: req.body.email } });

    if (existingUser) {
      throw createHttpError(409, "Email already used");
    }

    const user = await prisma.user.create({
      data: {
        ...req.body,
        password: await hashPassword(req.body.password)
      },
      select: publicUserSelect
    });

    res.status(201).json({ user, token: signToken(user) });
  } catch (error) {
    next(error);
  }
}

export async function login(req, res, next) {
  try {
    const user = await prisma.user.findUnique({ where: { email: req.body.email } });

    if (!user || !(await comparePassword(req.body.password, user.password))) {
      throw createHttpError(401, "Invalid credentials");
    }

    const publicUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt
    };

    res.json({ user: publicUser, token: signToken(user) });
  } catch (error) {
    next(error);
  }
}

export function me(req, res) {
  res.json({ user: req.user });
}

export function logout(req, res) {
  res.json({ message: "Logged out" });
}
