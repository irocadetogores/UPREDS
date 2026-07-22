import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Card, CardContent } from "@/components/ui/Card";
import { AcceptInviteButton } from "./AcceptInviteButton";

export default async function InvitePage({ params }: { params: { token: string } }) {
  const session = await getServerSession(authOptions);
  const invite = await prisma.invite.findUnique({
    where: { token: params.token },
    include: { organization: true },
  });

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6 dark:bg-slate-950">
      <Card className="w-full max-w-md">
        <CardContent className="pt-6 text-center">
          {!invite || invite.acceptedAt || invite.expiresAt < new Date() ? (
            <p className="text-slate-600 dark:text-slate-400">Esta invitación no es válida o ha caducado.</p>
          ) : (
            <>
              <h1 className="text-xl font-semibold text-slate-900 dark:text-white">
                Te han invitado a {invite.organization.name}
              </h1>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Rol asignado: <strong>{invite.role}</strong>
              </p>

              {session?.user ? (
                <div className="mt-6">
                  <AcceptInviteButton token={params.token} />
                </div>
              ) : (
                <div className="mt-6 space-y-3 text-sm text-slate-600 dark:text-slate-400">
                  <p>Inicia sesión o crea una cuenta con el email {invite.email} y vuelve a abrir este enlace.</p>
                  <div className="flex justify-center gap-3">
                    <Link href="/login" className="font-medium text-brand-600 dark:text-brand-400">
                      Iniciar sesión
                    </Link>
                    <Link href="/register" className="font-medium text-brand-600 dark:text-brand-400">
                      Crear cuenta
                    </Link>
                  </div>
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>
    </main>
  );
}
