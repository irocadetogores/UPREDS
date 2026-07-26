"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const appName = process.env.NEXT_PUBLIC_APP_NAME || "Buzzloop";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Resumen", icon: "🏠", exact: true },
  { href: "/dashboard/calendar", label: "Calendario", icon: "🗓️" },
  { href: "/dashboard/analytics", label: "Analítica", icon: "📊" },
  { href: "/dashboard/ads", label: "Anuncios", icon: "🎯" },
  { href: "/dashboard/reports", label: "Informes", icon: "📄" },
];

const SETTINGS_ITEMS = [
  { href: "/dashboard/settings", label: "Organización", icon: "🏢" },
  { href: "/dashboard/settings/connections", label: "Conexiones", icon: "🔗" },
  { href: "/dashboard/settings/team", label: "Equipo", icon: "👥" },
  { href: "/dashboard/settings/billing", label: "Facturación", icon: "💳" },
];

export function Sidebar() {
  const pathname = usePathname();

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname === href || pathname?.startsWith(href + "/");

  const renderLink = (item: { href: string; label: string; icon: string; exact?: boolean }) => {
    const active = isActive(item.href, item.exact ?? item.href === "/dashboard/settings");
    return (
      <Link
        key={item.href}
        href={item.href}
        className={cn(
          "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all",
          active
            ? "bg-brand-gradient text-white shadow-glow"
            : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
        )}
      >
        <span className={cn("text-base transition-transform group-hover:scale-110", active && "grayscale-0")}>
          {item.icon}
        </span>
        {item.label}
      </Link>
    );
  };

  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200/80 bg-white/70 px-4 py-6 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/70 md:flex">
      <Link
        href="/dashboard"
        className="mb-8 flex items-center gap-2.5 px-2 text-lg font-bold text-slate-900 dark:text-white"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-glow">
          🐝
        </span>
        {appName}
      </Link>

      <nav className="flex-1 space-y-1">
        {NAV_ITEMS.map(renderLink)}

        <p className="mb-1 mt-7 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Configuración
        </p>
        {SETTINGS_ITEMS.map(renderLink)}
      </nav>

      <div className="mt-4 rounded-2xl bg-brand-50 p-4 dark:bg-brand-900/20">
        <p className="text-sm font-semibold text-brand-800 dark:text-brand-200">¿Necesitas ayuda?</p>
        <p className="mt-1 text-xs text-brand-600/80 dark:text-brand-300/70">
          Consulta la guía para sacar el máximo partido a {appName}.
        </p>
      </div>
    </aside>
  );
}
