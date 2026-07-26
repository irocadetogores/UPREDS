import Link from "next/link";
import { Suspense } from "react";
import { AuthShell } from "@/components/auth/AuthShell";
import { LoginForm } from "./LoginForm";

export default function LoginPage() {
  return (
    <AuthShell title="Bienvenido de nuevo" subtitle="Inicia sesión para continuar en tu panel.">
      <Suspense>
        <LoginForm />
      </Suspense>
      <p className="mt-8 text-center text-sm text-slate-500 dark:text-slate-400">
        ¿No tienes cuenta?{" "}
        <Link href="/register" className="font-semibold text-brand-600 hover:text-brand-700 dark:text-brand-400">
          Crea una gratis
        </Link>
      </p>
    </AuthShell>
  );
}
