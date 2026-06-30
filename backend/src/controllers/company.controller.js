import { prisma } from "../config/prisma.js";
import { createHttpError } from "../utils/httpError.js";

export async function listCompanies(req, res, next) {
  try {
    const companies = await prisma.company.findMany({
      where: req.query.search ? { name: { contains: req.query.search, mode: "insensitive" } } : undefined,
      include: { contacts: true, opportunities: true },
      orderBy: { createdAt: "desc" }
    });
    res.json({ companies });
  } catch (error) {
    next(error);
  }
}

export async function getCompany(req, res, next) {
  try {
    const company = await prisma.company.findUnique({
      where: { id: req.params.id },
      include: { contacts: true, opportunities: true }
    });
    if (!company) throw createHttpError(404, "Company not found");
    res.json({ company });
  } catch (error) {
    next(error);
  }
}

export async function createCompany(req, res, next) {
  try {
    const company = await prisma.company.create({ data: req.body });
    res.status(201).json({ company });
  } catch (error) {
    next(error);
  }
}

export async function updateCompany(req, res, next) {
  try {
    const company = await prisma.company.update({ where: { id: req.params.id }, data: req.body });
    res.json({ company });
  } catch (error) {
    next(error);
  }
}

export async function deleteCompany(req, res, next) {
  try {
    await prisma.company.delete({ where: { id: req.params.id } });
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}
