import { requireCurrentUser } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";
import { OrganizationForm } from "./OrganizationForm";

export default async function OrganizationSettingsPage() {
  const user = await requireCurrentUser();

  const organization = await prisma.organization.findUnique({
    where: { id: user.organizationId },
  });

  if (!organization) return null;

  const canEdit = user.role === "OWNER" || user.role === "ADMIN";

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">Organización</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Información general de tu espacio de trabajo.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Detalles</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <OrganizationForm name={organization.name} canEdit={canEdit} />

          <dl className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-4 text-sm dark:border-slate-800">
            <div>
              <dt className="text-slate-400">Identificador</dt>
              <dd className="text-slate-700 dark:text-slate-300">{organization.slug}</dd>
            </div>
            <div>
              <dt className="text-slate-400">Plan</dt>
              <dd>
                <Badge tone="info">{organization.plan}</Badge>
              </dd>
            </div>
            <div>
              <dt className="text-slate-400">Creada</dt>
              <dd className="text-slate-700 dark:text-slate-300">{formatDate(organization.createdAt)}</dd>
            </div>
            <div>
              <dt className="text-slate-400">Tu rol</dt>
              <dd className="text-slate-700 dark:text-slate-300">{user.role}</dd>
            </div>
          </dl>
        </CardContent>
      </Card>
    </div>
  );
}
