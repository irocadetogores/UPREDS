import Link from "next/link";

// Aviso grande y visible de que las cifras del panel son de demostración.
// Se muestra mientras la organización siga teniendo las cuentas de ejemplo
// creadas al registrarse; desaparece sola en cuanto se conecta una red real.
export function DemoBanner() {
  return (
    <div className="rounded-2xl border-2 border-amber-400 bg-amber-50 p-5 shadow-sm dark:border-amber-500/60 dark:bg-amber-950/30 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <span className="mt-0.5 shrink-0 rounded-lg bg-amber-400 px-3 py-1 text-sm font-extrabold uppercase tracking-wider text-amber-950">
            Demo
          </span>
          <div>
            <p className="text-lg font-bold text-amber-900 dark:text-amber-200 sm:text-xl">
              Estos datos son de ejemplo, no son tuyos
            </p>
            <p className="mt-1 text-sm text-amber-800 dark:text-amber-300">
              Seguidores, interacciones y campañas son ficticios para que veas cómo funciona UPREDS.
              Conecta tus redes sociales para ver tus cifras reales.
            </p>
          </div>
        </div>

        <Link
          href="/dashboard/settings/connections"
          className="shrink-0 rounded-xl bg-amber-500 px-5 py-3 text-center text-sm font-bold text-white transition hover:bg-amber-600"
        >
          Conectar mis redes
        </Link>
      </div>
    </div>
  );
}
