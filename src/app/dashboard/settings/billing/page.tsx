import { requireCurrentUser } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { PLANS } from "@/lib/plans";
import { formatCurrency, formatDate } from "@/lib/utils";
import { syncSubscriptionForOrganization } from "@/lib/billing";
import { UpgradeButton, ManageBillingButton } from "./BillingActions";

export const dynamic = "force-dynamic";

export default async function BillingPage() {
  const user = await requireCurrentUser();

  // Recupera el estado real desde Stripe antes de leer la DB. Así, si el
  // usuario paga y el webhook no llegó a activar el plan (mala configuración
  // en producción, reinicio del servidor a mitad, etc.), entrar aquí lo
  // arregla solo, sin esperar a que el webhook reintente.
  await syncSubscriptionForOrganization(user.organizationId);

  const organization = await prisma.organization.findUnique({
    where: { id: user.organizationId },
    include: { subscription: true },
  });

  const currentPlan = organization?.plan ?? "FREE";
  const subscription = organization?.subscription;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">Facturación</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Gestiona tu plan y método de pago.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Plan actual</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center justify-between gap-4 pt-0">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-semibold text-slate-900 dark:text-white">{currentPlan}</span>
              {subscription?.status && (
                <Badge tone={subscription.status === "active" ? "success" : "warning"}>{subscription.status}</Badge>
              )}
            </div>
            {subscription?.currentPeriodEnd && (
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Próxima renovación: {formatDate(subscription.currentPeriodEnd)}
              </p>
            )}
          </div>
          {subscription?.stripeCustomerId && <ManageBillingButton />}
        </CardContent>
      </Card>

      <div>
        <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">Cambiar de plan</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((plan) => (
            <Card key={plan.id} className={currentPlan === plan.id ? "border-brand-500" : undefined}>
              <CardContent className="pt-5">
                <p className="font-semibold text-slate-900 dark:text-white">{plan.name}</p>
                <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
                  {plan.priceMonthly === 0 ? "Gratis" : formatCurrency(plan.priceMonthly)}
                  {plan.priceMonthly > 0 && <span className="text-sm font-normal text-slate-400">/mes</span>}
                </p>
                <div className="mt-4">
                  {currentPlan === plan.id ? (
                    <Badge tone="info">Plan actual</Badge>
                  ) : plan.id === "FREE" ? (
                    <p className="text-xs text-slate-400">Cancela tu suscripción para volver a este plan.</p>
                  ) : (
                    <UpgradeButton planId={plan.id} label="Cambiar a este plan" />
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Card className="border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/60">
        <CardContent className="pt-5 text-sm text-slate-600 dark:text-slate-400">
          <strong className="text-slate-800 dark:text-slate-200">Para activar cobros reales:</strong> configura tu
          cuenta de Stripe y añade <code>STRIPE_SECRET_KEY</code>, <code>STRIPE_WEBHOOK_SECRET</code> y los
          <code> STRIPE_PRICE_*</code> de cada plan en tu archivo <code>.env</code>. Consulta el README para el paso a paso.
        </CardContent>
      </Card>
    </div>
  );
}
