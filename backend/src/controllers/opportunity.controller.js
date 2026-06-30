import { prisma } from "../config/prisma.js";
import { createHttpError } from "../utils/httpError.js";

const include = { contact: true, company: true, notes: { include: { author: true } } };

export async function listOpportunities(req, res, next) {
  try {
    const opportunities = await prisma.opportunity.findMany({
      where: { status: req.query.status },
      include: { contact: true, company: true },
      orderBy: { createdAt: "desc" }
    });
    res.json({ opportunities });
  } catch (error) {
    next(error);
  }
}

export async function getOpportunity(req, res, next) {
  try {
    const opportunity = await prisma.opportunity.findUnique({ where: { id: req.params.id }, include });
    if (!opportunity) throw createHttpError(404, "Opportunity not found");
    res.json({ opportunity });
  } catch (error) {
    next(error);
  }
}

export async function createOpportunity(req, res, next) {
  try {
    const opportunity = await prisma.opportunity.create({ data: req.body, include });
    res.status(201).json({ opportunity });
  } catch (error) {
    next(error);
  }
}

export async function updateOpportunity(req, res, next) {
  try {
    const opportunity = await prisma.opportunity.update({
      where: { id: req.params.id },
      data: req.body,
      include
    });
    res.json({ opportunity });
  } catch (error) {
    next(error);
  }
}

export async function deleteOpportunity(req, res, next) {
  try {
    await prisma.opportunity.delete({ where: { id: req.params.id } });
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}
