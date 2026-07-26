import { requireCurrentUser } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { Topbar } from "@/components/dashboard/Topbar";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const user = await requireCurrentUser();

  const organization = await prisma.organization.findUnique({
    where: { id: user.organizationId },
    select: { name: true, plan: true },
  });

  return (
    <div className="flex min-h-screen bg-slate-100/70 dark:bg-slate-950">
      <Sidebar />
      <div className="flex flex-1 flex-col">
        <Topbar
          organizationName={organization?.name ?? user.organizationName}
          plan={organization?.plan ?? "FREE"}
          userName={user.name}
        />
        <main className="mx-auto w-full max-w-7xl flex-1 px-6 py-8">
          <div className="animate-fade-up">{children}</div>
        </main>
      </div>
    </div>
  );
}
