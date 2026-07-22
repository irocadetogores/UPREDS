"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireCurrentUser } from "@/lib/session";

const updateSchema = z.object({
  name: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
});

export interface OrganizationFormState {
  error?: string;
  success?: boolean;
}

export async function updateOrganizationAction(
  _prev: OrganizationFormState,
  formData: FormData
): Promise<OrganizationFormState> {
  const user = await requireCurrentUser();
  if (user.role !== "OWNER" && user.role !== "ADMIN") {
    return { error: "No tienes permisos para editar la organización." };
  }

  const parsed = updateSchema.safeParse({ name: formData.get("name") });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Datos inválidos" };
  }

  await prisma.organization.update({
    where: { id: user.organizationId },
    data: { name: parsed.data.name },
  });

  revalidatePath("/dashboard/settings");
  revalidatePath("/dashboard");
  return { success: true };
}
