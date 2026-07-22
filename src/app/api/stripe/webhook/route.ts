import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { prisma } from "@/lib/prisma";
import { getStripe } from "@/lib/stripe";
import type { Plan } from "@prisma/client";
import type Stripe from "stripe";

// Stripe requiere el cuerpo sin procesar para verificar la firma del webhook.
export async function POST(request: Request) {
  const body = await request.text();
  const signature = headers().get("stripe-signature");
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!signature || !webhookSecret) {
    return NextResponse.json({ error: "Webhook no configurado" }, { status: 400 });
  }

  let stripe;
  try {
    stripe = getStripe();
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (err: any) {
    return NextResponse.json({ error: `Firma inválida: ${err.message}` }, { status: 400 });
  }

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;
      const organizationId = session.metadata?.organizationId;
      const planId = session.metadata?.planId as Plan | undefined;
      if (organizationId && session.subscription) {
        const stripeSubscription = await stripe.subscriptions.retrieve(session.subscription as string);
        await prisma.subscription.upsert({
          where: { organizationId },
          update: {
            stripeSubscriptionId: stripeSubscription.id,
            stripePriceId: stripeSubscription.items.data[0]?.price.id,
            status: stripeSubscription.status,
            currentPeriodEnd: new Date(stripeSubscription.current_period_end * 1000),
          },
          create: {
            organizationId,
            stripeCustomerId: session.customer as string,
            stripeSubscriptionId: stripeSubscription.id,
            stripePriceId: stripeSubscription.items.data[0]?.price.id,
            status: stripeSubscription.status,
            currentPeriodEnd: new Date(stripeSubscription.current_period_end * 1000),
          },
        });
        if (planId) {
          await prisma.organization.update({ where: { id: organizationId }, data: { plan: planId } });
        }
      }
      break;
    }
    case "customer.subscription.updated":
    case "customer.subscription.deleted": {
      const stripeSubscription = event.data.object as Stripe.Subscription;
      const existing = await prisma.subscription.findUnique({
        where: { stripeSubscriptionId: stripeSubscription.id },
      });
      if (existing) {
        await prisma.subscription.update({
          where: { id: existing.id },
          data: {
            status: stripeSubscription.status,
            currentPeriodEnd: new Date(stripeSubscription.current_period_end * 1000),
          },
        });
        if (event.type === "customer.subscription.deleted") {
          await prisma.organization.update({ where: { id: existing.organizationId }, data: { plan: "FREE" } });
        }
      }
      break;
    }
    default:
      break;
  }

  return NextResponse.json({ received: true });
}
