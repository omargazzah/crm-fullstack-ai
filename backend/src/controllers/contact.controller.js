import { prisma } from "../config/prisma.js";
import { createHttpError } from "../utils/httpError.js";

const include = { company: true, opportunities: true, notes: { include: { author: true } } };

export async function listContacts(req, res, next) {
  try {
    const { search, status } = req.query;
    const contacts = await prisma.contact.findMany({
      where: {
        status,
        OR: search
          ? [
              { firstName: { contains: search, mode: "insensitive" } },
              { lastName: { contains: search, mode: "insensitive" } },
              { email: { contains: search, mode: "insensitive" } },
              { phone: { contains: search, mode: "insensitive" } }
            ]
          : undefined
      },
      include: { company: true },
      orderBy: { createdAt: "desc" }
    });

    res.json({ contacts });
  } catch (error) {
    next(error);
  }
}

export async function getContact(req, res, next) {
  try {
    const contact = await prisma.contact.findUnique({ where: { id: req.params.id }, include });
    if (!contact) throw createHttpError(404, "Contact not found");
    res.json({ contact });
  } catch (error) {
    next(error);
  }
}

export async function createContact(req, res, next) {
  try {
    const contact = await prisma.contact.create({ data: req.body, include: { company: true } });
    res.status(201).json({ contact });
  } catch (error) {
    next(error);
  }
}

export async function updateContact(req, res, next) {
  try {
    const contact = await prisma.contact.update({
      where: { id: req.params.id },
      data: req.body,
      include: { company: true }
    });
    res.json({ contact });
  } catch (error) {
    next(error);
  }
}

export async function deleteContact(req, res, next) {
  try {
    await prisma.contact.delete({ where: { id: req.params.id } });
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}
