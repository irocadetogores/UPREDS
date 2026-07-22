"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireCurrentUser } from "@/lib/session";
import { generateDailyMetrics } from "@/lib/mock-metrics";
import type { Network } from "@prisma/client";

const connectSchema = z.object({
  network: z.enum(["INSTAGRAM", "FACEBOOK", "X", "LINKEDIN", "TIKTOK", "YOUTUBE"]),
  handle: z.string().min(1, "Introduce el nombre de usuario"),
  displayName: z.string().min(1, "Introduce el nombre a mostrar"),
});

export interface ConnectAccountState {
  error?: string;
  success?: boolean;
}

// Conecta una cuenta en modo demostración: crea el registro y genera
// histórico de métricas de ejemplo. La conexión OAuth real con cada red
// social requiere configurar las credenciales de desarrollador correspondientes
// (ver .env.example) y sustituir esta función por el flujo OAuth real.
export async function connectSocialAccountAction(
  _prev: ConnectAccountState,
  formData: FormData
): Promise<ConnectAccountState> {
  const user = await requireCurrentUser();

  const parsed = connectSchema.safeParse({
    network: formData.get("network"),
    handle: formData.get("handle"),
    displayName: formData.get("displayName"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Datos inválidos" };
  }

  const { network, handle, displayName } = parsed.data;

  const existing = await prisma.socialAccount.findUnique({
    where: {
      organizationId_network_handle: {
        organizationId: user.organizationId,
        network: network as Network,
        handle,
      },
    },
  });
  if (existing) {
    return { error: "Esa cuenta ya está conectada" };
  }

  const account = await prisma.socialAccount.create({
    data: {
      organizationId: user.organizationId,
      network: network as Network,
      handle,
      displayName,
      connected: true,
    },
  });

  const metrics = generateDailyMetrics(30, 500, Date.now() % 100000);
  await prisma.dailyMetric.createMany({
    data: metrics.map((m) => ({
      socialAccountId: account.id,
      date: m.date,
      followers: m.followers,
      impressions: m.impressions,
      engagements: m.engagements,
      clicks: m.clicks,
    })),
  });

  revalidatePath("/dashboard/settings/connections");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function disconnectSocialAccountAction(accountId: string) {
  const user = await requireCurrentUser();
  await prisma.socialAccount.updateMany({
    where: { id: accountId, organizationId: user.organizationId },
    data: { connected: false },
  });
  revalidatePath("/dashboard/settings/connections");
  revalidatePath("/dashboard");
}
