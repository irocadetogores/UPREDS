import Link from "next/link";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { PLANS } from "@/lib/plans";
import { cn, formatCurrency } from "@/lib/utils";

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-16">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white">Precios simples, sin sorpresas</h1>
          <p className="mt-3 text-slate-600 dark:text-slate-400">
            Elige el plan que mejor se adapta a tu negocio. Cambia o cancela cuando quieras.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((plan) => (
            <Card
              key={plan.id}
              className={cn(
                "flex flex-col",
                plan.highlighted && "border-brand-500 ring-2 ring-brand-100 dark:ring-brand-900/40"
              )}
            >
              <CardContent className="flex flex-1 flex-col pt-6">
                {plan.highlighted && (
                  <span className="mb-3 inline-block w-fit rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700 dark:bg-brand-900/40 dark:text-brand-300">
                    Más popular
                  </span>
                )}
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{plan.name}</h2>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{plan.description}</p>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-slate-900 dark:text-white">
                    {plan.priceMonthly === 0 ? "Gratis" : formatCurrency(plan.priceMonthly)}
                  </span>
                  {plan.priceMonthly > 0 && <span className="text-sm text-slate-400">/mes</span>}
                </div>

                <ul className="mt-6 flex-1 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <span className="mt-0.5 text-brand-500">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>

                <Link href={`/register?plan=${plan.id}`} className="mt-6">
                  <Button variant={plan.highlighted ? "primary" : "outline"} className="w-full">
                    {plan.priceMonthly === 0 ? "Empezar gratis" : "Elegir plan"}
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-slate-400">
          Los pagos se procesan de forma segura con Stripe. Los precios no incluyen impuestos aplicables.
        </p>
      </main>
      <Footer />
    </>
  );
}
