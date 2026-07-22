import Link from "next/link";

const appName = process.env.NEXT_PUBLIC_APP_NAME || "SocialSuite";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 py-10 dark:border-slate-800">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-slate-500 dark:text-slate-400 md:flex-row">
        <p>© {new Date().getFullYear()} {appName}. Todos los derechos reservados.</p>
        <div className="flex gap-6">
          <Link href="/pricing">Precios</Link>
          <Link href="/login">Iniciar sesión</Link>
          <Link href="/register">Crear cuenta</Link>
        </div>
      </div>
    </footer>
  );
}
