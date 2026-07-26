import { requireCurrentUser } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { KpiCard } from "@/components/ui/KpiCard";
import { Badge } from "@/components/ui/Badge";
import { Table, Thead, Tbody, Tr, Th, Td } from "@/components/ui/Table";
import { NetworkBadge, type NetworkId } from "@/components/ui/NetworkBadge";
import { formatCurrency, formatNumber } from "@/lib/utils";

const STATUS_LABEL: Record<string, string> = {
  ACTIVE: "Activa",
  PAUSED: "Pausada",
  ENDED: "Finalizada",
  DRAFT: "Borrador",
};

const STATUS_TONE: Record<string, "success" | "warning" | "neutral" | "danger"> = {
  ACTIVE: "success",
  PAUSED: "warning",
  ENDED: "neutral",
  DRAFT: "neutral",
};

export default async function AdsPage() {
  const user = await requireCurrentUser();

  const campaigns = await prisma.adCampaign.findMany({
    where: { organizationId: user.organizationId },
    orderBy: { createdAt: "desc" },
  });

  const totalBudget = campaigns.reduce((sum, c) => sum + c.budget, 0);
  const totalSpent = campaigns.reduce((sum, c) => sum + c.spent, 0);
  const totalClicks = campaigns.reduce((sum, c) => sum + c.clicks, 0);
  const totalConversions = campaigns.reduce((sum, c) => sum + c.conversions, 0);
  const avgCpc = totalClicks > 0 ? totalSpent / totalClicks : 0;
  const avgCpa = totalConversions > 0 ? totalSpent / totalConversions : 0;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">Anuncios</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Sigue el rendimiento de tus campañas de publicidad en redes sociales.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard label="Gasto total" value={formatCurrency(totalSpent)} delta={`de ${formatCurrency(totalBudget)}`} icon="💰" />
        <KpiCard label="Clics" value={formatNumber(totalClicks)} icon="🖱️" />
        <KpiCard label="CPC medio" value={formatCurrency(avgCpc)} icon="📉" />
        <KpiCard label="CPA medio" value={formatCurrency(avgCpa)} icon="🎯" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Campañas</CardTitle>
        </CardHeader>
        <CardContent>
          {campaigns.length === 0 ? (
            <p className="py-10 text-center text-sm text-slate-400">
              No hay campañas todavía. Conecta una cuenta de anuncios para empezar a verlas aquí.
            </p>
          ) : (
            <Table>
              <Thead>
                <Tr>
                  <Th>Campaña</Th>
                  <Th>Red</Th>
                  <Th>Estado</Th>
                  <Th>Presupuesto</Th>
                  <Th>Gastado</Th>
                  <Th>Clics</Th>
                  <Th>CPC</Th>
                  <Th>Conversiones</Th>
                  <Th>ROAS aprox.</Th>
                </Tr>
              </Thead>
              <Tbody>
                {campaigns.map((c) => {
                  const cpc = c.clicks > 0 ? c.spent / c.clicks : 0;
                  const roas = c.spent > 0 ? (c.conversions * 25) / c.spent : 0;
                  return (
                    <Tr key={c.id}>
                      <Td className="font-medium text-slate-900 dark:text-white">{c.name}</Td>
                      <Td>
                        <NetworkBadge network={c.network as NetworkId} />
                      </Td>
                      <Td>
                        <Badge tone={STATUS_TONE[c.status]}>{STATUS_LABEL[c.status]}</Badge>
                      </Td>
                      <Td>{formatCurrency(c.budget)}</Td>
                      <Td>{formatCurrency(c.spent)}</Td>
                      <Td>{formatNumber(c.clicks)}</Td>
                      <Td>{formatCurrency(cpc)}</Td>
                      <Td>{c.conversions}</Td>
                      <Td>{roas.toFixed(1)}x</Td>
                    </Tr>
                  );
                })}
              </Tbody>
            </Table>
          )}
        </CardContent>
      </Card>

      <Card className="border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/60">
        <CardContent className="pt-5 text-sm text-slate-600 dark:text-slate-400">
          <strong className="text-slate-800 dark:text-slate-200">Conectar cuentas de anuncios reales:</strong>{" "}
          para sincronizar campañas reales de Meta Ads, X Ads, LinkedIn Ads o TikTok Ads, es necesario registrar
          una app de desarrollador en cada plataforma y autorizar el acceso vía OAuth. Estas campañas son datos de
          demostración.
        </CardContent>
      </Card>
    </div>
  );
}
