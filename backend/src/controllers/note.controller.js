import { prisma } from "../config/prisma.js";
import { createHttpError } from "../utils/httpError.js";

const include = {
  author: { select: { id: true, name: true, email: true, role: true } },
  contact: true,
  opportunity: true
};

export async function listNotes(req, res, next) {
  try {
    const notes = await prisma.note.findMany({
      where: {
        contactId: req.query.contactId,
        opportunityId: req.query.opportunityId
      },
      include,
      orderBy: { createdAt: "desc" }
    });
    res.json({ notes });
  } catch (error) {
    next(error);
  }
}

export async function getNote(req, res, next) {
  try {
    const note = await prisma.note.findUnique({ where: { id: req.params.id }, include });
    if (!note) throw createHttpError(404, "Note not found");
    res.json({ note });
  } catch (error) {
    next(error);
  }
}

export async function createNote(req, res, next) {
  try {
    const note = await prisma.note.create({
      data: { ...req.body, authorId: req.user.id },
      include
    });
    res.status(201).json({ note });
  } catch (error) {
    next(error);
  }
}

export async function updateNote(req, res, next) {
  try {
    const note = await prisma.note.update({
      where: { id: req.params.id },
      data: req.body,
      include
    });
    res.json({ note });
  } catch (error) {
    next(error);
  }
}

export async function deleteNote(req, res, next) {
  try {
    await prisma.note.delete({ where: { id: req.params.id } });
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}
