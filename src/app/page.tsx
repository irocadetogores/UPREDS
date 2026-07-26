import Link from "next/link";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";

const appName = process.env.NEXT_PUBLIC_APP_NAME || "Buzzloop";

const FEATURES = [
  {
    title: "Calendario de contenido",
    description:
      "Planifica y programa publicaciones en Instagram, Facebook, X, LinkedIn, TikTok y YouTube desde un único calendario.",
    icon: "🗓️",
  },
  {
    title: "Analítica avanzada",
    description:
      "Sigue el crecimiento de seguidores, impresiones, engagement y clics con paneles claros y exportables.",
    icon: "📊",
  },
  {
    title: "Gestión de anuncios",
    description:
      "Controla el gasto, el CPC, el CPA y el ROAS de tus campañas de Ads en todas tus plataformas.",
    icon: "🎯",
  },
  {
    title: "Informes de marca blanca",
    description:
      "Genera informes listos para enviar a clientes o dirección, con tu propia marca.",
    icon: "📄",
  },
  {
    title: "Equipos y roles",
    description:
      "Invita a tu equipo o a tus clientes con permisos de propietario, administrador, editor o visor.",
    icon: "👥",
  },
  {
    title: "Multi-cliente",
    description:
      "Gestiona varias marcas u organizaciones desde una sola cuenta, ideal para agencias.",
    icon: "🏢",
  },
];

const FAQS = [
  {
    q: "¿Necesito conectar mis redes sociales de verdad?",
    a: "La plataforma incluye un modo de demostración con datos de ejemplo para que puedas probar todo el flujo. Para publicar y sincronizar datos reales, cada organización conecta sus propias cuentas mediante el acceso oficial de cada red social.",
  },
  {
    q: "¿Puedo cambiar de plan en cualquier momento?",
    a: "Sí, puedes cambiar de plan o cancelar cuando quieras desde el panel de facturación.",
  },
  {
    q: "¿Sirve para gestionar varios clientes como agencia?",
    a: "Sí, el plan Business permite crear varias organizaciones y gestionar cada una con su propio equipo y datos aislados.",
  },
];

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="bg-mesh relative overflow-hidden">
          <div className="mx-auto max-w-6xl px-6 pb-24 pt-20 text-center sm:pt-28">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-200/60 bg-white/70 px-4 py-1.5 text-sm font-medium text-brand-700 shadow-sm backdrop-blur dark:border-brand-800/60 dark:bg-slate-900/60 dark:text-brand-300">
              <span className="flex h-2 w-2 rounded-full bg-brand-gradient" />
              Todas tus redes sociales, en un solo lugar
            </span>
            <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-slate-900 dark:text-white md:text-6xl">
              Gestiona, mide y haz crecer tus redes{" "}
              <span className="text-gradient">sin esfuerzo</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600 dark:text-slate-400">
              {appName} centraliza la programación de contenido, la analítica y la gestión de anuncios
              de todas tus redes sociales para que tomes mejores decisiones en menos tiempo.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <Link href="/register">
                <Button size="lg">Empezar gratis →</Button>
              </Link>
              <Link href="/pricing">
                <Button size="lg" variant="outline">
                  Ver precios
                </Button>
              </Link>
            </div>
            <p className="mt-4 text-sm text-slate-400">No se requiere tarjeta de crédito para el plan gratuito.</p>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="mx-auto max-w-6xl px-6 py-16">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Todo lo que necesitas para gestionar tus redes</h2>
            <p className="mt-3 text-slate-600 dark:text-slate-400">
              Sustituye media docena de herramientas sueltas por una sola plataforma.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <Card key={f.title}>
                <CardContent className="pt-6">
                  <div className="mb-3 text-3xl">{f.icon}</div>
                  <h3 className="mb-1.5 font-semibold text-slate-900 dark:text-white">{f.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{f.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-4xl px-6 py-16">
          <Card className="bg-brand-500 text-center dark:bg-brand-600">
            <CardContent className="py-14">
              <h2 className="text-3xl font-bold text-white">Empieza a gestionar tus redes hoy mismo</h2>
              <p className="mx-auto mt-3 max-w-xl text-brand-50">
                Crea tu cuenta gratuita en menos de un minuto. Sin permanencia.
              </p>
              <Link href="/register">
                <Button size="lg" variant="secondary" className="mt-6 bg-white text-brand-700 hover:bg-brand-50">
                  Crear cuenta gratis
                </Button>
              </Link>
            </CardContent>
          </Card>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-3xl px-6 py-16">
          <h2 className="mb-8 text-center text-3xl font-bold text-slate-900 dark:text-white">Preguntas frecuentes</h2>
          <div className="space-y-4">
            {FAQS.map((item) => (
              <Card key={item.q}>
                <CardContent className="pt-5">
                  <h3 className="font-semibold text-slate-900 dark:text-white">{item.q}</h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{item.a}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
