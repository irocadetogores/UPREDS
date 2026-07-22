"use client";

import { signOut } from "next-auth/react";
import { Badge } from "@/components/ui/Badge";

interface TopbarProps {
  organizationName: string;
  plan: string;
  userName?: string | null;
}

export function Topbar({ organizationName, plan, userName }: TopbarProps) {
  return (
    <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4 dark:border-slate-800 dark:bg-slate-900">
      <div>
        <p className="text-sm font-semibold text-slate-900 dark:text-white">{organizationName}</p>
        <Badge tone="info" className="mt-1">
          Plan {plan}
        </Badge>
      </div>
      <div className="flex items-center gap-4">
        <span className="text-sm text-slate-600 dark:text-slate-300">{userName}</span>
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="text-sm font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"
        >
          Cerrar sesión
        </button>
      </div>
    </header>
  );
}
