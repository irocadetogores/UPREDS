import { prisma } from "@/lib/prisma";
import { getStripe } from "@/lib/stripe";
import { PLANS, type PlanId } from "@/lib/plans";
import type Stripe from "stripe";

// Determina a qué plan corresponde un Price ID de Stripe, comparando contra
// las variables de entorno STRIPE_PRICE_* configuradas para cada plan.
function planIdFromPriceId(priceId: string | undefined): PlanId | null {
  if (!priceId) return null;
  for (const plan of PLANS) {
    if (plan.priceEnvVar && process.env[plan.priceEnvVar] === priceId) {
      return plan.id;
    }
  }
  return null;
}

/**
 * Sincroniza el estado real de la suscripción de Stripe con nuestra base de
 * datos para una organización dada. Se usa en dos sitios:
 *
 *  1. El webhook de Stripe (checkout.session.completed / subscription.updated)
 *  2. La página de Facturación, cada vez que se visita — así, si el webhook
 *     no está configurado o falla en producción, el usuario recupera su plan
 *     de pago en cuanto entra a revisar su cuenta, sin depender del webhook.
 *
 * "Pagué y no pasó nada" se debía casi siempre a que la activación del plan
 * dependía ÚNICAMENTE del webhook. Con esta función, el pago se refleja
 * también de forma activa (no solo pasiva/event-driven).
 */
export async function syncSubscriptionForOrganization(organizationId: string): Promise<void> {
  const subscription = await prisma.subscription.findUnique({ where: { organizationId } });
  if (!subscription?.stripeCustomerId) return;

  let stripe;
  try {
    stripe = getStripe();
  } catch {
    return; // Stripe no configurado todavía — no hay nada que sincronizar
  }

  const stripeSubscriptions = await stripe.subscriptions.list({
    customer: subscription.stripeCustomerId,
    status: "all",
    limit: 1,
  });

  const stripeSubscription: Stripe.Subscription | undefined = stripeSubscriptions.data[0];
  if (!stripeSubscription) return;

  const priceId = stripeSubscription.items.data[0]?.price.id;
  const planId = planIdFromPriceId(priceId);

  await prisma.subscription.update({
    where: { organizationId },
    data: {
      stripeSubscriptionId: stripeSubscription.id,
      stripePriceId: priceId,
      status: stripeSubscription.status,
      currentPeriodEnd: new Date(stripeSubscription.current_period_end * 1000),
    },
  });

  const isActive = stripeSubscription.status === "active" || stripeSubscription.status === "trialing";
  if (planId && isActive) {
    await prisma.organization.update({ where: { id: organizationId }, data: { plan: planId } });
  } else if (!isActive) {
    await prisma.organization.update({ where: { id: organizationId }, data: { plan: "FREE" } });
  }
}
