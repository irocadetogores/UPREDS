"use server";

import { z } from "zod";
import crypto from "crypto";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireCurrentUser } from "@/lib/session";

const inviteSchema = z.object({
  email: z.string().email("Email no válido"),
  role: z.enum(["ADMIN", "EDITOR", "VIEWER"]),
});

export interface InviteState {
  error?: string;
  inviteUrl?: string;
}

const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

export async function inviteMemberAction(_prev: InviteState, formData: FormData): Promise<InviteState> {
  const user = await requireCurrentUser();

  if (user.role !== "OWNER" && user.role !== "ADMIN") {
    return { error: "No tienes permisos para invitar miembros." };
  }

  const parsed = inviteSchema.safeParse({
    email: formData.get("email"),
    role: formData.get("role"),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Datos inválidos" };
  }

  const { email, role } = parsed.data;
  const token = crypto.randomBytes(24).toString("hex");
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 7);

  await prisma.invite.create({
    data: {
      email: email.toLowerCase(),
      role,
      token,
      expiresAt,
      organizationId: user.organizationId,
      invitedById: user.id,
    },
  });

  revalidatePath("/dashboard/settings/team");

  // No hay proveedor de email configurado por defecto: se genera un enlace
  // para compartir manualmente. Añade RESEND_API_KEY (o similar) en .env
  // y conéctalo aquí para enviarlo automáticamente por correo.
  return { inviteUrl: `${appUrl}/invite/${token}` };
}

export async function removeMemberAction(membershipId: string) {
  const user = await requireCurrentUser();
  if (user.role !== "OWNER" && user.role !== "ADMIN") return;

  await prisma.membership.deleteMany({
    where: { id: membershipId, organizationId: user.organizationId, role: { not: "OWNER" } },
  });
  revalidatePath("/dashboard/settings/team");
}

export async function acceptInviteAction(token: string) {
  const user = await requireCurrentUser();

  const invite = await prisma.invite.findUnique({ where: { token } });
  if (!invite || invite.acceptedAt || invite.expiresAt < new Date()) {
    return { error: "La invitación no es válida o ha caducado." };
  }

  await prisma.membership.upsert({
    where: { userId_organizationId: { userId: user.id, organizationId: invite.organizationId } },
    update: {},
    create: { userId: user.id, organizationId: invite.organizationId, role: invite.role },
  });

  await prisma.invite.update({ where: { id: invite.id }, data: { acceptedAt: new Date() } });

  return { success: true };
}
