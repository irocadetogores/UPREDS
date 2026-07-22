"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireCurrentUser } from "@/lib/session";

const createPostSchema = z.object({
  content: z.string().min(1, "Escribe el contenido de la publicación"),
  scheduledAt: z.string().min(1, "Elige fecha y hora"),
  socialAccountIds: z.array(z.string()).min(1, "Selecciona al menos una red social"),
});

export interface PostFormState {
  error?: string;
  success?: boolean;
}

export async function createPostAction(_prev: PostFormState, formData: FormData): Promise<PostFormState> {
  const user = await requireCurrentUser();

  const parsed = createPostSchema.safeParse({
    content: formData.get("content"),
    scheduledAt: formData.get("scheduledAt"),
    socialAccountIds: formData.getAll("socialAccountIds"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Datos inválidos" };
  }

  const { content, scheduledAt, socialAccountIds } = parsed.data;

  const accounts = await prisma.socialAccount.findMany({
    where: { id: { in: socialAccountIds }, organizationId: user.organizationId },
    select: { id: true },
  });
  if (accounts.length === 0) {
    return { error: "Las cuentas seleccionadas no son válidas" };
  }

  await prisma.post.create({
    data: {
      organizationId: user.organizationId,
      authorId: user.id,
      content,
      status: "SCHEDULED",
      scheduledAt: new Date(scheduledAt),
      targets: {
        create: accounts.map((a) => ({ socialAccountId: a.id, status: "SCHEDULED" as const })),
      },
    },
  });

  revalidatePath("/dashboard/calendar");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function deletePostAction(postId: string) {
  const user = await requireCurrentUser();
  await prisma.post.deleteMany({
    where: { id: postId, organizationId: user.organizationId },
  });
  revalidatePath("/dashboard/calendar");
  revalidatePath("/dashboard");
}
