import { prisma } from "@/lib/prisma";
import { generateDailyMetrics } from "@/lib/mock-metrics";
import type { Network } from "@prisma/client";

const DEMO_ACCOUNTS: { network: Network; handle: string; displayName: string; baseFollowers: number }[] = [
  { network: "INSTAGRAM", handle: "@tumarca", displayName: "Tu Marca", baseFollowers: 8200 },
  { network: "FACEBOOK", handle: "tumarca", displayName: "Tu Marca", baseFollowers: 5400 },
  { network: "X", handle: "@tumarca", displayName: "Tu Marca", baseFollowers: 3100 },
  { network: "LINKEDIN", handle: "tu-marca", displayName: "Tu Marca", baseFollowers: 1900 },
];

// Rellena una organización recién creada con datos de demostración (cuentas,
// métricas históricas, publicaciones y campañas de anuncios) para que el
// panel se vea "vivo" desde el primer inicio de sesión — clave para vender
// el producto en una demo o durante el periodo de prueba gratuito.
export async function seedDemoDataForOrganization(organizationId: string, authorId: string) {
  let seed = 1;

  for (const account of DEMO_ACCOUNTS) {
    const socialAccount = await prisma.socialAccount.create({
      data: {
        organizationId,
        network: account.network,
        handle: account.handle,
        displayName: account.displayName,
        connected: true,
      },
    });

    const metrics = generateDailyMetrics(90, account.baseFollowers, seed++);
    await prisma.dailyMetric.createMany({
      data: metrics.map((m) => ({
        socialAccountId: socialAccount.id,
        date: m.date,
        followers: m.followers,
        impressions: m.impressions,
        engagements: m.engagements,
        clicks: m.clicks,
      })),
    });
  }

  const firstAccount = await prisma.socialAccount.findFirst({ where: { organizationId } });

  const now = new Date();
  const inDays = (n: number) => new Date(now.getTime() + n * 24 * 60 * 60 * 1000);

  await prisma.post.create({
    data: {
      organizationId,
      authorId,
      content: "🚀 ¡Bienvenido! Esta es una publicación de ejemplo programada para la próxima semana.",
      status: "SCHEDULED",
      scheduledAt: inDays(3),
      targets: firstAccount
        ? { create: [{ socialAccountId: firstAccount.id, status: "SCHEDULED" }] }
        : undefined,
    },
  });

  await prisma.post.create({
    data: {
      organizationId,
      authorId,
      content: "📈 Así se ve una publicación ya publicada, con su estado y red asociada.",
      status: "PUBLISHED",
      publishedAt: inDays(-2),
      targets: firstAccount
        ? { create: [{ socialAccountId: firstAccount.id, status: "PUBLISHED" }] }
        : undefined,
    },
  });

  await prisma.adCampaign.createMany({
    data: [
      {
        organizationId,
        name: "Lanzamiento primavera",
        network: "INSTAGRAM",
        status: "ACTIVE",
        budget: 800,
        spent: 412.5,
        clicks: 1830,
        impressions: 92500,
        conversions: 64,
        startDate: inDays(-14),
      },
      {
        organizationId,
        name: "Retargeting web",
        network: "FACEBOOK",
        status: "ACTIVE",
        budget: 500,
        spent: 210.2,
        clicks: 940,
        impressions: 41200,
        conversions: 38,
        startDate: inDays(-7),
      },
      {
        organizationId,
        name: "Awareness marca",
        network: "X",
        status: "PAUSED",
        budget: 300,
        spent: 300,
        clicks: 520,
        impressions: 28700,
        conversions: 11,
        startDate: inDays(-30),
        endDate: inDays(-2),
      },
    ],
  });
}
