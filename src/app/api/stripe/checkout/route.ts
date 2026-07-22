import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getStripe } from "@/lib/stripe";
import { getPlan, type PlanId } from "@/lib/plans";

const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  const user = session?.user as any;
  if (!user?.organizationId) {
    return NextResponse.json({ error: "No autenticado" }, { status: 401 });
  }

  const { planId } = (await request.json()) as { planId: PlanId };
  const plan = getPlan(planId);
  const priceId = plan.priceEnvVar ? process.env[plan.priceEnvVar] : undefined;

  if (!priceId) {
    return NextResponse.json(
      {
        error:
          "Este plan aún no tiene un precio de Stripe configurado. Añade STRIPE_PRICE_* en tu archivo .env para activar los cobros reales.",
      },
      { status: 400 }
    );
  }

  let stripe;
  try {
    stripe = getStripe();
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 400 });
  }

  const subscription = await prisma.subscription.findUnique({
    where: { organizationId: user.organizationId },
  });

  let customerId = subscription?.stripeCustomerId ?? undefined;
  if (!customerId) {
    const customer = await stripe.customers.create({
      email: user.email,
      metadata: { organizationId: user.organizationId },
    });
    customerId = customer.id;
    await prisma.subscription.upsert({
      where: { organizationId: user.organizationId },
      update: { stripeCustomerId: customerId },
      create: { organizationId: user.organizationId, stripeCustomerId: customerId },
    });
  }

  const checkoutSession = await stripe.checkout.sessions.create({
    mode: "subscription",
    customer: customerId,
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${appUrl}/dashboard/settings/billing?checkout=success`,
    cancel_url: `${appUrl}/dashboard/settings/billing?checkout=cancelled`,
    metadata: { organizationId: user.organizationId, planId },
  });

  return NextResponse.json({ url: checkoutSession.url });
}
