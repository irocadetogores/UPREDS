import { requireCurrentUser } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { KpiCard } from "@/components/ui/KpiCard";
import { FollowersChart } from "@/components/charts/FollowersChart";
import { EngagementBarChart } from "@/components/charts/EngagementBarChart";
import { AudiencePieChart } from "@/components/charts/AudiencePieChart";
import { NETWORK_LABELS, type NetworkId } from "@/components/ui/NetworkBadge";
import { formatDate, formatNumber } from "@/lib/utils";

export default async function AnalyticsPage() {
  const user = await requireCurrentUser();

  const ninetyDaysAgo = new Date();
  ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 90);

  const accounts = await prisma.socialAccount.findMany({
    where: { organizationId: user.organizationId },
    include: {
      metrics: { where: { date: { gte: ninetyDaysAgo } }, orderBy: { date: "asc" } },
    },
  });

  const followersByDate = new Map<string, number>();
  const engagementsByNetwork = new Map<string, number>();
  let totalImpressions = 0;
  let totalEngagements = 0;
  let totalClicks = 0;
  let totalFollowers = 0;

  for (const account of accounts) {
    const latest = account.metrics[account.metrics.length - 1];
    if (latest) totalFollowers += latest.followers;

    let networkEngagements = engagementsByNetwork.get(account.network) ?? 0;

    for (const m of account.metrics) {
      const key = formatDate(m.date);
      followersByDate.set(key, (followersByDate.get(key) ?? 0) + m.followers);
      totalImpressions += m.impressions;
      totalEngagements += m.engagements;
      totalClicks += m.clicks;
      networkEngagements += m.engagements;
    }
    engagementsByNetwork.set(account.network, networkEngagements);
  }

  const followersSeries = Array.from(followersByDate.entries()).map(([date, followers]) => ({
    date,
    followers,
  }));

  const engagementBars = Array.from(engagementsByNetwork.entries()).map(([network, engagements]) => ({
    network: NETWORK_LABELS[network as NetworkId] ?? network,
    engagements,
  }));

  const audienceSlices = accounts
    .filter((a) => a.metrics.length > 0)
    .map((a) => ({
      network: NETWORK_LABELS[a.network as NetworkId] ?? a.network,
      followers: a.metrics[a.metrics.length - 1]?.followers ?? 0,
    }));

  const engagementRate = totalImpressions > 0 ? (totalEngagements / totalImpressions) * 100 : 0;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">Analítica</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Rendimiento de tus redes sociales en los últimos 90 días.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard label="Seguidores totales" value={formatNumber(totalFollowers)} icon="👥" />
        <KpiCard label="Impresiones (90 días)" value={formatNumber(totalImpressions)} icon="👁️" />
        <KpiCard label="Interacciones (90 días)" value={formatNumber(totalEngagements)} icon="❤️" />
        <KpiCard label="Tasa de interacción" value={`${engagementRate.toFixed(1)}%`} icon="⚡" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Crecimiento de seguidores</CardTitle>
        </CardHeader>
        <CardContent>
          {followersSeries.length === 0 ? (
            <p className="py-12 text-center text-sm text-slate-400">
              Conecta una red social para ver la evolución de seguidores.
            </p>
          ) : (
            <FollowersChart data={followersSeries} />
          )}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Interacciones por red</CardTitle>
          </CardHeader>
          <CardContent>
            {engagementBars.length === 0 ? (
              <p className="py-12 text-center text-sm text-slate-400">Sin datos todavía.</p>
            ) : (
              <EngagementBarChart data={engagementBars} />
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Audiencia por red</CardTitle>
          </CardHeader>
          <CardContent>
            {audienceSlices.length === 0 ? (
              <p className="py-12 text-center text-sm text-slate-400">Sin datos todavía.</p>
            ) : (
              <AudiencePieChart data={audienceSlices} />
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Clics totales</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <p className="text-3xl font-semibold text-slate-900 dark:text-white">{formatNumber(totalClicks)}</p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">En los últimos 90 días, todas las redes.</p>
        </CardContent>
      </Card>
    </div>
  );
}
