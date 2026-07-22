"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const appName = process.env.NEXT_PUBLIC_APP_NAME || "SocialSuite";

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

  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-white px-4 py-6 dark:border-slate-800 dark:bg-slate-900 md:flex">
      <Link href="/dashboard" className="mb-8 flex items-center gap-2 px-2 text-lg font-bold text-slate-900 dark:text-white">
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-500 text-white">S</span>
        {appName}
      </Link>

      <nav className="flex-1 space-y-1">
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800",
              isActive(item.href, item.exact) &&
                "bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300"
            )}
          >
            <span>{item.icon}</span>
            {item.label}
          </Link>
        ))}

        <p className="mb-1 mt-6 px-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
          Configuración
        </p>
        {SETTINGS_ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800",
              isActive(item.href, item.href === "/dashboard/settings") &&
                "bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300"
            )}
          >
            <span>{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
