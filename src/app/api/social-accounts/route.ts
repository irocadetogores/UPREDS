import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

async function getOrgId() {
  const session = await getServerSession(authOptions);
  return (session?.user as any)?.organizationId as string | undefined;
}

export async function GET() {
  const organizationId = await getOrgId();
  if (!organizationId) return NextResponse.json({ error: "No autenticado" }, { status: 401 });

  const accounts = await prisma.socialAccount.findMany({ where: { organizationId } });
  return NextResponse.json({ accounts });
}
