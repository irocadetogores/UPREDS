// Crea una organización de demostración con un usuario de acceso directo,
// para poder enseñar la plataforma (a un cliente, inversor, etc.) sin pasar
// por el registro. Ejecutar con: npm run db:seed
import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";
import { seedDemoDataForOrganization } from "../src/lib/seed-demo-data";

const prisma = new PrismaClient();

const DEMO_EMAIL = "demo@socialsuite.app";
const DEMO_PASSWORD = "demo1234";

async function main() {
  const existing = await prisma.user.findUnique({ where: { email: DEMO_EMAIL } });
  if (existing) {
    console.log(`El usuario de demo ya existe (${DEMO_EMAIL}). Nada que hacer.`);
    return;
  }

  const passwordHash = await bcrypt.hash(DEMO_PASSWORD, 10);

  const user = await prisma.user.create({
    data: {
      name: "Usuario Demo",
      email: DEMO_EMAIL,
      passwordHash,
    },
  });

  const organization = await prisma.organization.create({
    data: {
      name: "Empresa de Demostración",
      slug: "demo",
      plan: "PRO",
      memberships: { create: { userId: user.id, role: "OWNER" } },
      subscription: { create: { status: "active" } },
    },
  });

  await seedDemoDataForOrganization(organization.id, user.id);

  console.log("Organización de demostración creada.");
  console.log(`  Email:    ${DEMO_EMAIL}`);
  console.log(`  Password: ${DEMO_PASSWORD}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
