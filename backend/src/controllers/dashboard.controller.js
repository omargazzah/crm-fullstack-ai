import { prisma } from "../config/prisma.js";

export async function getDashboardStats(req, res, next) {
  try {
    const now = new Date();
    const startOfDay = new Date(now);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(now);
    endOfDay.setHours(23, 59, 59, 999);

    const [clients, prospects, openOpportunities, potentialRevenue, tasksToday] = await Promise.all([
      prisma.contact.count({ where: { status: "CLIENT" } }),
      prisma.contact.count({ where: { status: "PROSPECT" } }),
      prisma.opportunity.count({ where: { status: { in: ["NEW", "DISCUSSION", "PROPOSAL_SENT"] } } }),
      prisma.opportunity.aggregate({
        where: { status: { in: ["NEW", "DISCUSSION", "PROPOSAL_SENT"] } },
        _sum: { estimatedAmount: true }
      }),
      prisma.task.count({
        where: {
          status: { not: "DONE" },
          dueDate: { gte: startOfDay, lte: endOfDay }
        }
      })
    ]);

    res.json({
      clients,
      prospects,
      openOpportunities,
      potentialRevenue: Number(potentialRevenue._sum.estimatedAmount || 0),
      tasksToday
    });
  } catch (error) {
    next(error);
  }
}
