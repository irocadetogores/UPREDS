import { requireCurrentUser } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { Card, CardContent } from "@/components/ui/Card";
import { ConnectAccountModal } from "./ConnectAccountModal";
import { AccountRow } from "./AccountRow";

export default async function ConnectionsPage() {
  const user = await requireCurrentUser();

  const accounts = await prisma.socialAccount.findMany({
    where: { organizationId: user.organizationId },
    orderBy: { createdAt: "asc" },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">Conexiones</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Conecta tus redes sociales para programar publicaciones y ver analítica.
          </p>
        </div>
        <ConnectAccountModal />
      </div>

      {accounts.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-sm text-slate-400">
            Aún no has conectado ninguna cuenta.
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {accounts.map((account) => (
            <AccountRow key={account.id} account={account} />
          ))}
        </div>
      )}

      <Card className="border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/60">
        <CardContent className="pt-5 text-sm text-slate-600 dark:text-slate-400">
          <strong className="text-slate-800 dark:text-slate-200">Conexión real con redes sociales:</strong> este
          botón crea cuentas de demostración. Para publicar y sincronizar datos reales, registra una app de
          desarrollador en Meta, X, LinkedIn, TikTok o Google, añade las credenciales en <code>.env</code> e
          implementa el flujo OAuth correspondiente (ver README).
        </CardContent>
      </Card>
    </div>
  );
}
