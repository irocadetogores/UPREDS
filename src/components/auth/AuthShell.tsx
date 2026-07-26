import Link from "next/link";
import { ReactNode } from "react";

const appName = process.env.NEXT_PUBLIC_APP_NAME || "Buzzloop";

const HIGHLIGHTS = [
  { icon: "🗓️", text: "Programa en Instagram, TikTok, X, LinkedIn y más" },
  { icon: "📊", text: "Analítica clara y exportable de todas tus redes" },
  { icon: "🎯", text: "Controla el rendimiento de tus anuncios" },
];

export function AuthShell({
  children,
  title,
  subtitle,
}: {
  children: ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <main className="flex min-h-screen bg-white dark:bg-slate-950">
      {/* Panel de marca */}
      <div className="relative hidden w-1/2 overflow-hidden bg-brand-gradient lg:flex lg:flex-col lg:justify-between lg:p-12">
        <div className="bg-mesh pointer-events-none absolute inset-0 opacity-60" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" />

        <Link href="/" className="relative flex items-center gap-2.5 text-xl font-bold text-white">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/20 backdrop-blur">
            <span className="text-lg">🐝</span>
          </span>
          {appName}
        </Link>

        <div className="relative">
          <h2 className="max-w-md text-3xl font-bold leading-tight text-white">
            Todas tus redes sociales, en un solo lugar.
          </h2>
          <ul className="mt-8 space-y-4">
            {HIGHLIGHTS.map((h) => (
              <li key={h.text} className="flex items-center gap-3 text-white/90">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 text-base backdrop-blur">
                  {h.icon}
                </span>
                <span className="text-sm">{h.text}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="relative text-sm text-white/70">
          © {new Date().getFullYear()} {appName}. Gestión de redes sociales.
        </p>
      </div>

      {/* Formulario */}
      <div className="flex w-full items-center justify-center px-6 py-12 lg:w-1/2">
        <div className="w-full max-w-md animate-fade-up">
          <div className="mb-8">
            <Link
              href="/"
              className="mb-8 inline-flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white lg:hidden"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-gradient text-white">
                🐝
              </span>
              {appName}
            </Link>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              {title}
            </h1>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>
          </div>
          {children}
        </div>
      </div>
    </main>
  );
}
