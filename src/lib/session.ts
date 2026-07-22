import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";

export interface CurrentUser {
  id: string;
  name?: string | null;
  email?: string | null;
  organizationId: string;
  organizationName: string;
  role: "OWNER" | "ADMIN" | "EDITOR" | "VIEWER";
}

// Usa esto en Server Components / Server Actions que requieren sesión + organización.
// Redirige a /login si no hay sesión válida.
export async function requireCurrentUser(): Promise<CurrentUser> {
  const session = await getServerSession(authOptions);
  const user = session?.user as any;

  if (!user?.id || !user?.organizationId) {
    redirect("/login");
  }

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    organizationId: user.organizationId,
    organizationName: user.organizationName,
    role: user.role ?? "VIEWER",
  };
}
