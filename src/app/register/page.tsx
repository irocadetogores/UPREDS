import Link from "next/link";
import { Suspense } from "react";
import { Card, CardContent } from "@/components/ui/Card";
import { RegisterForm } from "./RegisterForm";

const appName = process.env.NEXT_PUBLIC_APP_NAME || "SocialSuite";

export default function RegisterPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6 py-16 dark:bg-slate-950">
      <div className="w-full max-w-md">
        <div className="mb-6 text-center">
          <Link href="/" className="text-xl font-bold text-slate-900 dark:text-white">
            {appName}
          </Link>
          <h1 className="mt-4 text-2xl font-semibold text-slate-900 dark:text-white">Crea tu cuenta</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Empieza gratis, sin tarjeta de crédito.
          </p>
        </div>

        <Card>
          <CardContent className="pt-6">
            <Suspense>
              <RegisterForm />
            </Suspense>
          </CardContent>
        </Card>

        <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
          ¿Ya tienes cuenta?{" "}
          <Link href="/login" className="font-medium text-brand-600 dark:text-brand-400">
            Inicia sesión
          </Link>
        </p>
      </div>
    </main>
  );
}
