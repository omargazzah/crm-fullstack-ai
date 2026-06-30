import { prisma } from "../config/prisma.js";
import { createHttpError } from "../utils/httpError.js";

const include = {
  assignedTo: { select: { id: true, name: true, email: true, role: true } },
  createdBy: { select: { id: true, name: true, email: true, role: true } }
};

export async function listTasks(req, res, next) {
  try {
    const tasks = await prisma.task.findMany({
      where: {
        status: req.query.status,
        assignedToId: req.query.assignedToId
      },
      include,
      orderBy: [{ dueDate: "asc" }, { createdAt: "desc" }]
    });
    res.json({ tasks });
  } catch (error) {
    next(error);
  }
}

export async function getTask(req, res, next) {
  try {
    const task = await prisma.task.findUnique({ where: { id: req.params.id }, include });
    if (!task) throw createHttpError(404, "Task not found");
    res.json({ task });
  } catch (error) {
    next(error);
  }
}

export async function createTask(req, res, next) {
  try {
    const task = await prisma.task.create({
      data: { ...req.body, createdById: req.user.id },
      include
    });
    res.status(201).json({ task });
  } catch (error) {
    next(error);
  }
}

export async function updateTask(req, res, next) {
  try {
    const task = await prisma.task.update({
      where: { id: req.params.id },
      data: req.body,
      include
    });
    res.json({ task });
  } catch (error) {
    next(error);
  }
}

export async function deleteTask(req, res, next) {
  try {
    await prisma.task.delete({ where: { id: req.params.id } });
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}
