import Link from "next/link";
import { Suspense } from "react";
import { Card, CardContent } from "@/components/ui/Card";
import { LoginForm } from "./LoginForm";

const appName = process.env.NEXT_PUBLIC_APP_NAME || "SocialSuite";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6 py-16 dark:bg-slate-950">
      <div className="w-full max-w-md">
        <div className="mb-6 text-center">
          <Link href="/" className="text-xl font-bold text-slate-900 dark:text-white">
            {appName}
          </Link>
          <h1 className="mt-4 text-2xl font-semibold text-slate-900 dark:text-white">Inicia sesión</h1>
        </div>

        <Card>
          <CardContent className="pt-6">
            <Suspense>
              <LoginForm />
            </Suspense>
          </CardContent>
        </Card>

        <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
          ¿No tienes cuenta?{" "}
          <Link href="/register" className="font-medium text-brand-600 dark:text-brand-400">
            Crea una gratis
          </Link>
        </p>
      </div>
    </main>
  );
}
