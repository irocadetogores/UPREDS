import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const createSchema = z.object({
  content: z.string().min(1),
  scheduledAt: z.string().min(1),
  socialAccountIds: z.array(z.string()).min(1),
});

async function getOrgId() {
  const session = await getServerSession(authOptions);
  return (session?.user as any)?.organizationId as string | undefined;
}

export async function GET() {
  const organizationId = await getOrgId();
  if (!organizationId) return NextResponse.json({ error: "No autenticado" }, { status: 401 });

  const posts = await prisma.post.findMany({
    where: { organizationId },
    orderBy: { createdAt: "desc" },
    include: { targets: { include: { socialAccount: true } } },
  });
  return NextResponse.json({ posts });
}

export async function POST(request: Request) {
  const organizationId = await getOrgId();
  const session = await getServerSession(authOptions);
  const userId = (session?.user as any)?.id as string | undefined;
  if (!organizationId || !userId) return NextResponse.json({ error: "No autenticado" }, { status: 401 });

  const body = await request.json();
  const parsed = createSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message }, { status: 400 });
  }

  const { content, scheduledAt, socialAccountIds } = parsed.data;
  const accounts = await prisma.socialAccount.findMany({
    where: { id: { in: socialAccountIds }, organizationId },
    select: { id: true },
  });
  if (accounts.length === 0) {
    return NextResponse.json({ error: "Cuentas no válidas" }, { status: 400 });
  }

  const post = await prisma.post.create({
    data: {
      organizationId,
      authorId: userId,
      content,
      status: "SCHEDULED",
      scheduledAt: new Date(scheduledAt),
      targets: { create: accounts.map((a) => ({ socialAccountId: a.id, status: "SCHEDULED" as const })) },
    },
  });

  return NextResponse.json({ post }, { status: 201 });
}
