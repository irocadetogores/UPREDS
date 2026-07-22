import { requireCurrentUser } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Table, Thead, Tbody, Tr, Th } from "@/components/ui/Table";
import { InviteForm } from "./InviteForm";
import { MemberRow } from "./MemberRow";
import { formatDate } from "@/lib/utils";

export default async function TeamPage() {
  const user = await requireCurrentUser();
  const canManage = user.role === "OWNER" || user.role === "ADMIN";

  const members = await prisma.membership.findMany({
    where: { organizationId: user.organizationId },
    include: { user: { select: { name: true, email: true } } },
    orderBy: { createdAt: "asc" },
  });

  const pendingInvites = canManage
    ? await prisma.invite.findMany({
        where: { organizationId: user.organizationId, acceptedAt: null, expiresAt: { gte: new Date() } },
        orderBy: { createdAt: "desc" },
      })
    : [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">Equipo</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Gestiona quién tiene acceso a {user.organizationName} y con qué permisos.
        </p>
      </div>

      {canManage && (
        <Card>
          <CardHeader>
            <CardTitle>Invitar a un miembro</CardTitle>
          </CardHeader>
          <CardContent>
            <InviteForm />
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Miembros ({members.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <Thead>
              <Tr>
                <Th>Nombre</Th>
                <Th>Email</Th>
                <Th>Rol</Th>
                <Th></Th>
              </Tr>
            </Thead>
            <Tbody>
              {members.map((m) => (
                <MemberRow key={m.id} member={m} canManage={canManage} />
              ))}
            </Tbody>
          </Table>
        </CardContent>
      </Card>

      {canManage && pendingInvites.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Invitaciones pendientes</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="divide-y divide-slate-100 dark:divide-slate-800">
              {pendingInvites.map((invite) => (
                <li key={invite.id} className="flex items-center justify-between py-3 text-sm">
                  <span className="text-slate-700 dark:text-slate-300">{invite.email}</span>
                  <span className="text-slate-400">
                    {invite.role} · expira el {formatDate(invite.expiresAt)}
                  </span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
