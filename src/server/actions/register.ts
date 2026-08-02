"use server";

import { z } from "zod";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/utils";
import { seedDemoDataForOrganization } from "@/lib/seed-demo-data";
import type { Plan } from "@prisma/client";

const registerSchema = z.object({
  name: z.string().min(2, "Introduce tu nombre"),
  company: z.string().min(2, "Introduce el nombre de tu empresa u organización"),
  email: z.string().email("Email no válido"),
  password: z.string().min(8, "La contraseña debe tener al menos 8 caracteres"),
  plan: z.enum(["FREE", "STARTER", "PRO", "BUSINESS"]).default("FREE"),
});

export interface RegisterState {
  error?: string;
  success?: boolean;
}

export async function registerAction(_prev: RegisterState, formData: FormData): Promise<RegisterState> {
  const parsed = registerSchema.safeParse({
    name: formData.get("name"),
    company: formData.get("company"),
    email: formData.get("email"),
    password: formData.get("password"),
    plan: formData.get("plan") || "FREE",
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Datos inválidos" };
  }

  const { name, company, email, password, plan } = parsed.data;
  const normalizedEmail = email.toLowerCase();

  const existing = await prisma.user.findUnique({ where: { email: normalizedEmail } });
  if (existing) {
    return { error: "Ya existe una cuenta con ese email. Inicia sesión." };
  }

  const passwordHash = await bcrypt.hash(password, 10);

  let baseSlug = slugify(company);
  let slug = baseSlug;
  let attempt = 1;
  while (await prisma.organization.findUnique({ where: { slug } })) {
    attempt += 1;
    slug = `${baseSlug}-${attempt}`;
  }

  const user = await prisma.user.create({
    data: {
      name,
      email: normalizedEmail,
      passwordHash,
    },
  });

  // La cuenta nace SIEMPRE en FREE. Si el usuario eligió un plan de pago,
  // se sube a ese plan únicamente cuando el pago se confirma de verdad
  // (ver reconciliación en /dashboard/settings/billing y el webhook de
  // Stripe) — nunca aquí, para que nadie obtenga acceso de pago sin pagar.
  const organization = await prisma.organization.create({
    data: {
      name: company,
      slug,
      plan: "FREE",
      memberships: {
        create: { userId: user.id, role: "OWNER" },
      },
      subscription: {
        create: { status: "active" },
      },
    },
  });

  try {
    await seedDemoDataForOrganization(organization.id, user.id);
  } catch {
    // Si el seed de demo falla no debe bloquear el registro del usuario.
  }

  return { success: true };
}
