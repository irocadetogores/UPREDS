import { requireCurrentUser } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Table, Thead, Tbody, Tr, Th, Td } from "@/components/ui/Table";
import { NetworkBadge, NETWORK_LABELS, type NetworkId } from "@/components/ui/NetworkBadge";
import { formatNumber } from "@/lib/utils";
import { ExportCsvButton } from "./ExportCsvButton";

export default async function ReportsPage() {
  const user = await requireCurrentUser();

  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const accounts = await prisma.socialAccount.findMany({
    where: { organizationId: user.organizationId },
    include: {
      metrics: { where: { date: { gte: thirtyDaysAgo } }, orderBy: { date: "asc" } },
    },
  });

  const rows = accounts.map((account) => {
    const first = account.metrics[0];
    const last = account.metrics[account.metrics.length - 1];
    const followersStart = first?.followers ?? 0;
    const followersEnd = last?.followers ?? 0;
    const growthPct = followersStart > 0 ? ((followersEnd - followersStart) / followersStart) * 100 : 0;
    const impressions = account.metrics.reduce((s, m) => s + m.impressions, 0);
    const engagements = account.metrics.reduce((s, m) => s + m.engagements, 0);
    const clicks = account.metrics.reduce((s, m) => s + m.clicks, 0);

    return {
      network: NETWORK_LABELS[account.network as NetworkId] ?? account.network,
      networkId: account.network as NetworkId,
      handle: account.handle,
      followersStart,
      followersEnd,
      growthPct,
      impressions,
      engagements,
      clicks,
    };
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">Informes</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Resumen de los últimos 30 días, listo para compartir con tu equipo o tus clientes.
          </p>
        </div>
        <ExportCsvButton rows={rows} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Rendimiento por red social</CardTitle>
        </CardHeader>
        <CardContent>
          {rows.length === 0 ? (
            <p className="py-10 text-center text-sm text-slate-400">
              Conecta redes sociales para generar tu primer informe.
            </p>
          ) : (
            <Table>
              <Thead>
                <Tr>
                  <Th>Cuenta</Th>
                  <Th>Seguidores inicio</Th>
                  <Th>Seguidores fin</Th>
                  <Th>Crecimiento</Th>
                  <Th>Impresiones</Th>
                  <Th>Interacciones</Th>
                  <Th>Clics</Th>
                </Tr>
              </Thead>
              <Tbody>
                {rows.map((r) => (
                  <Tr key={r.handle + r.networkId}>
                    <Td>
                      <div className="flex items-center gap-2">
                        <NetworkBadge network={r.networkId} />
                        <span className="text-xs text-slate-400">{r.handle}</span>
                      </div>
                    </Td>
                    <Td>{formatNumber(r.followersStart)}</Td>
                    <Td>{formatNumber(r.followersEnd)}</Td>
                    <Td className={r.growthPct >= 0 ? "text-emerald-600" : "text-red-600"}>
                      {r.growthPct >= 0 ? "+" : ""}
                      {r.growthPct.toFixed(1)}%
                    </Td>
                    <Td>{formatNumber(r.impressions)}</Td>
                    <Td>{formatNumber(r.engagements)}</Td>
                    <Td>{formatNumber(r.clicks)}</Td>
                  </Tr>
                ))}
              </Tbody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
