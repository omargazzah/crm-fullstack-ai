import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";

dotenv.config();

const prisma = new PrismaClient();

async function main() {
  await prisma.note.deleteMany();
  await prisma.task.deleteMany();
  await prisma.opportunity.deleteMany();
  await prisma.contact.deleteMany();
  await prisma.company.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash("Password123!", 10);

  const admin = await prisma.user.create({
    data: {
      name: "Admin CRM",
      email: "admin@crm.local",
      password: passwordHash,
      role: "ADMIN"
    }
  });

  const sales = await prisma.user.create({
    data: {
      name: "Commercial Demo",
      email: "sales@crm.local",
      password: passwordHash,
      role: "SALES"
    }
  });

  const acme = await prisma.company.create({
    data: {
      name: "Acme France",
      industry: "SaaS",
      address: "12 rue de la Paix, 75002 Paris",
      phone: "+33 1 23 45 67 89",
      website: "https://acme.example"
    }
  });

  const nova = await prisma.company.create({
    data: {
      name: "Nova Industrie",
      industry: "Manufacturing",
      address: "5 avenue des Machines, 69003 Lyon",
      phone: "+33 4 12 34 56 78",
      website: "https://nova.example"
    }
  });

  const alice = await prisma.contact.create({
    data: {
      firstName: "Alice",
      lastName: "Martin",
      email: "alice.martin@acme.example",
      phone: "+33 6 11 22 33 44",
      status: "CLIENT",
      companyId: acme.id
    }
  });

  const mehdi = await prisma.contact.create({
    data: {
      firstName: "Mehdi",
      lastName: "Benali",
      email: "mehdi.benali@nova.example",
      phone: "+33 6 55 66 77 88",
      status: "PROSPECT",
      companyId: nova.id
    }
  });

  const opportunity = await prisma.opportunity.create({
    data: {
      title: "Abonnement CRM entreprise",
      estimatedAmount: 24000,
      status: "DISCUSSION",
      expectedCloseDate: new Date("2026-07-30"),
      contactId: mehdi.id,
      companyId: nova.id
    }
  });

  await prisma.opportunity.create({
    data: {
      title: "Extension support premium",
      estimatedAmount: 8500,
      status: "PROPOSAL_SENT",
      expectedCloseDate: new Date("2026-08-15"),
      contactId: alice.id,
      companyId: acme.id
    }
  });

  await prisma.task.createMany({
    data: [
      {
        title: "Relancer Nova Industrie",
        description: "Valider le périmètre de la proposition commerciale.",
        dueDate: new Date("2026-06-30T10:00:00.000Z"),
        status: "TODO",
        priority: "HIGH",
        assignedToId: sales.id,
        createdById: admin.id
      },
      {
        title: "Préparer le rendez-vous Acme",
        description: "Lister les questions sur le support premium.",
        dueDate: new Date("2026-07-01T14:00:00.000Z"),
        status: "IN_PROGRESS",
        priority: "MEDIUM",
        assignedToId: sales.id,
        createdById: admin.id
      }
    ]
  });

  await prisma.note.createMany({
    data: [
      {
        content: "Client satisfait, potentiel d'upsell sur le support.",
        contactId: alice.id,
        authorId: sales.id
      },
      {
        content: "Le prospect souhaite une démonstration avec son équipe finance.",
        opportunityId: opportunity.id,
        authorId: sales.id
      }
    ]
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
