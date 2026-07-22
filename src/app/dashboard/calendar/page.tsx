import Link from "next/link";
import { requireCurrentUser } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { MonthCalendar } from "@/components/dashboard/MonthCalendar";
import { NewPostModal } from "./NewPostModal";
import { PostList } from "./PostList";
import type { NetworkId } from "@/components/ui/NetworkBadge";

export default async function CalendarPage() {
  const user = await requireCurrentUser();

  const accounts = await prisma.socialAccount.findMany({
    where: { organizationId: user.organizationId, connected: true },
    orderBy: { createdAt: "asc" },
  });

  const posts = await prisma.post.findMany({
    where: { organizationId: user.organizationId },
    orderBy: { createdAt: "desc" },
    include: { targets: { include: { socialAccount: true } } },
    take: 50,
  });

  const scheduled = posts.filter((p) => p.status === "SCHEDULED");
  const published = posts.filter((p) => p.status === "PUBLISHED");

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">Calendario de contenido</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Programa y gestiona tus publicaciones en todas tus redes sociales.
          </p>
        </div>
        <NewPostModal
          accounts={accounts.map((a) => ({
            id: a.id,
            network: a.network as NetworkId,
            displayName: a.displayName,
            handle: a.handle,
          }))}
        />
      </div>

      {accounts.length === 0 && (
        <Card className="border-amber-200 bg-amber-50 dark:border-amber-900/40 dark:bg-amber-900/10">
          <CardContent className="pt-5 text-sm text-amber-800 dark:text-amber-300">
            Aún no tienes redes sociales conectadas.{" "}
            <Link href="/dashboard/settings/connections" className="font-semibold underline">
              Conecta una cuenta
            </Link>{" "}
            para poder programar publicaciones.
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardContent className="pt-5">
            <MonthCalendar posts={posts.map((p) => ({ id: p.id, content: p.content, scheduledAt: p.scheduledAt }))} />
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Programadas ({scheduled.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <PostList posts={scheduled} />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Publicadas recientemente ({published.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <PostList posts={published.slice(0, 10)} />
        </CardContent>
      </Card>
    </div>
  );
}
