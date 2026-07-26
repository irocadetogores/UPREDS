"use client";

import { signOut } from "next-auth/react";

interface TopbarProps {
  organizationName: string;
  plan: string;
  userName?: string | null;
}

export function Topbar({ organizationName, plan, userName }: TopbarProps) {
  const initial = (userName?.trim()?.[0] ?? "?").toUpperCase();

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200/80 bg-white/80 px-6 py-3.5 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80">
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-gradient text-sm font-bold text-white shadow-glow">
          {(organizationName?.[0] ?? "B").toUpperCase()}
        </span>
        <div>
          <p className="text-sm font-semibold leading-tight text-slate-900 dark:text-white">
            {organizationName}
          </p>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-brand-600 dark:text-brand-400">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
            Plan {plan}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden items-center gap-2.5 sm:flex">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-sm font-semibold text-brand-700 dark:bg-brand-900/40 dark:text-brand-300">
            {initial}
          </span>
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{userName}</span>
        </div>
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
        >
          Salir
        </button>
      </div>
    </header>
  );
}
