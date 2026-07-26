import Link from "next/link";
import { Button } from "@/components/ui/Button";

const appName = process.env.NEXT_PUBLIC_APP_NAME || "Buzzloop";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/60 bg-white/70 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/70">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2.5 text-lg font-bold text-slate-900 dark:text-white">
          <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-glow">
            🐝
          </span>
          {appName}
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-300 md:flex">
          <a href="#features" className="transition-colors hover:text-slate-900 dark:hover:text-white">
            Funcionalidades
          </a>
          <Link href="/pricing" className="transition-colors hover:text-slate-900 dark:hover:text-white">
            Precios
          </Link>
          <a href="#faq" className="transition-colors hover:text-slate-900 dark:hover:text-white">
            FAQ
          </a>
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href="/login"
            className="hidden rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-300 dark:hover:text-white sm:block"
          >
            Iniciar sesión
          </Link>
          <Link href="/register">
            <Button size="sm">Empezar gratis</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
