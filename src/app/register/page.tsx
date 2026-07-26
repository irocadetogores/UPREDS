import Link from "next/link";
import { Suspense } from "react";
import { AuthShell } from "@/components/auth/AuthShell";
import { RegisterForm } from "./RegisterForm";

export default function RegisterPage() {
  return (
    <AuthShell
      title="Crea tu cuenta"
      subtitle="Empieza gratis en menos de un minuto. Sin tarjeta de crédito."
    >
      <Suspense>
        <RegisterForm />
      </Suspense>
      <p className="mt-8 text-center text-sm text-slate-500 dark:text-slate-400">
        ¿Ya tienes cuenta?{" "}
        <Link href="/login" className="font-semibold text-brand-600 hover:text-brand-700 dark:text-brand-400">
          Inicia sesión
        </Link>
      </p>
    </AuthShell>
  );
}
