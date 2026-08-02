import Link from "next/link";
import { requireCurrentUser } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { KpiCard } from "@/components/ui/KpiCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { NetworkBadge, type NetworkId } from "@/components/ui/NetworkBadge";
import { formatCurrency, formatDateTime, formatNumber } from "@/lib/utils";
import { DemoBanner } from "@/components/dashboard/DemoBanner";

export default async function DashboardOverviewPage() {
  const user = await requireCurrentUser();

  const socialAccounts = await prisma.socialAccount.findMany({
    where: { organizationId: user.organizationId },
    include: {
      metrics: { orderBy: { date: "desc" }, take: 2 },
    },
  });

  let totalFollowers = 0;
  let previousFollowers = 0;
  let totalEngagements7d = 0;

  for (const account of socialAccounts) {
    const [latest, previous] = account.metrics;
    if (latest) totalFollowers += latest.followers;
    if (previous) previousFollowers += previous.followers;
  }

  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  const recentMetrics = await prisma.dailyMetric.findMany({
    where: {
      socialAccount: { organizationId: user.organizationId },
      date: { gte: sevenDaysAgo },
    },
  });
  totalEngagements7d = recentMetrics.reduce((sum, m) => sum + m.engagements, 0);

  const scheduledPosts = await prisma.post.count({
    where: { organizationId: user.organizationId, status: "SCHEDULED" },
  });

  const campaigns = await prisma.adCampaign.findMany({
    where: { organizationId: user.organizationId },
  });
  const totalSpend = campaigns.reduce((sum, c) => sum + c.spent, 0);

  const followerDelta = previousFollowers > 0 ? totalFollowers - previousFollowers : 0;

  const upcomingPosts = await prisma.post.findMany({
    where: { organizationId: user.organizationId, status: "SCHEDULED" },
    orderBy: { scheduledAt: "asc" },
    take: 5,
    include: { targets: { include: { socialAccount: true } } },
  });

  // Si siguen las cuentas de ejemplo creadas al registrarse, avisamos de que
  // las cifras del panel no son reales.
  const esDemo = socialAccounts.some((a) => a.displayName === "Tu Marca");
  
  return (
    <div className="space-y-8">
      {esDemo && <DemoBanner />}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
          Hola, {user.name?.split(" ")[0] ?? "de nuevo"} 👋
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Esto es lo que está pasando en {user.organizationName} ahora mismo.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          label="Seguidores totales"
          value={formatNumber(totalFollowers)}
          delta={followerDelta !== 0 ? `${followerDelta > 0 ? "+" : ""}${formatNumber(followerDelta)}` : undefined}
          deltaTone={followerDelta >= 0 ? "up" : "down"}
          icon="👥"
        />
        <KpiCard label="Interacciones (7 días)" value={formatNumber(totalEngagements7d)} icon="❤️" />
        <KpiCard label="Publicaciones programadas" value={String(scheduledPosts)} icon="🗓️" />
        <KpiCard label="Gasto en anuncios" value={formatCurrency(totalSpend)} icon="🎯" />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Próximas publicaciones</CardTitle>
            <Link href="/dashboard/calendar" className="text-sm font-medium text-brand-600 dark:text-brand-400">
              Ver calendario
            </Link>
          </CardHeader>
          <CardContent>
            {upcomingPosts.length === 0 ? (
              <p className="py-8 text-center text-sm text-slate-400">
                No tienes publicaciones programadas todavía.
              </p>
            ) : (
              <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                {upcomingPosts.map((post) => (
                  <li key={post.id} className="flex items-start justify-between gap-4 py-3">
                    <div>
                      <p className="text-sm text-slate-800 dark:text-slate-200">{post.content}</p>
                      <p className="mt-1 text-xs text-slate-400">
                        {post.scheduledAt ? formatDateTime(post.scheduledAt) : "Sin fecha"}
                      </p>
                    </div>
                    <div className="flex shrink-0 gap-1.5">
                      {post.targets.map((t) => (
                        <NetworkBadge key={t.id} network={t.socialAccount.network as NetworkId} />
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Cuentas conectadas</CardTitle>
          </CardHeader>
          <CardContent>
            {socialAccounts.length === 0 ? (
              <p className="py-4 text-center text-sm text-slate-400">Ninguna cuenta conectada aún.</p>
            ) : (
              <ul className="space-y-3">
                {socialAccounts.map((account) => (
                  <li key={account.id} className="flex items-center justify-between">
                    <NetworkBadge network={account.network as NetworkId} />
                    <Badge tone={account.connected ? "success" : "neutral"}>
                      {account.connected ? "Conectada" : "Desconectada"}
                    </Badge>
                  </li>
                ))}
              </ul>
            )}
            <Link
              href="/dashboard/settings/connections"
              className="mt-4 block text-center text-sm font-medium text-brand-600 dark:text-brand-400"
            >
              Gestionar conexiones
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
