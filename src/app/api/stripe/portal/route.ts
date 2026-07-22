import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getStripe } from "@/lib/stripe";

const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

export async function POST() {
  const session = await getServerSession(authOptions);
  const user = session?.user as any;
  if (!user?.organizationId) {
    return NextResponse.json({ error: "No autenticado" }, { status: 401 });
  }

  const subscription = await prisma.subscription.findUnique({
    where: { organizationId: user.organizationId },
  });
  if (!subscription?.stripeCustomerId) {
    return NextResponse.json({ error: "No hay una suscripción activa en Stripe para esta organización." }, { status: 400 });
  }

  let stripe;
  try {
    stripe = getStripe();
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 400 });
  }

  const portalSession = await stripe.billingPortal.sessions.create({
    customer: subscription.stripeCustomerId,
    return_url: `${appUrl}/dashboard/settings/billing`,
  });

  return NextResponse.json({ url: portalSession.url });
}
