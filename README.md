# Buzzloop

Plataforma de gestión de redes sociales al estilo Metricool: calendario de
contenido, analítica, gestión de anuncios, informes, facturación por
suscripción (Stripe) y organizaciones multi-cliente con equipos y roles.

Construida con Next.js 14 (App Router), TypeScript, Tailwind CSS, Prisma y
NextAuth. Pensada como base de producto ("SaaS starter") lista para
personalizar y vender.

> **¿Quieres desplegarla en la nube (Fly.io + Supabase, región Irlanda) sin
> instalar nada en tu ordenador?** Ve directamente a [DEPLOY.md](./DEPLOY.md).

## 1. Requisitos previos

- Node.js 18.18 o superior y npm — solo si quieres ejecutar la app en local
  para desarrollarla. Descárgalo de https://nodejs.org (versión LTS). Si vas
  a desplegar directamente en la nube (ver [DEPLOY.md](./DEPLOY.md)), no
  necesitas instalar nada de esto.
- Una base de datos Postgres. Recomendado: un proyecto gratuito en
  https://supabase.com (elige la región **West EU (Ireland)**).

## 2. Puesta en marcha (desarrollo local, opcional)

```bash
cd aplicacion
npm install
cp .env.example .env
```

Abre `.env` y rellena `DATABASE_URL` y `DIRECT_URL` con la cadena de
conexión de tu proyecto Supabase (Project Settings → Database), y genera un
valor para `NEXTAUTH_SECRET`:

```bash
openssl rand -base64 32
```

```bash
npm run db:migrate   # crea las tablas en Supabase
npm run db:seed      # crea una organización de demo con datos de ejemplo
npm run dev
```

Abre http://localhost:3000. Puedes:

- Registrar una cuenta nueva desde "Empezar gratis" (se crea tu organización
  automáticamente, con datos de demostración precargados).
- O iniciar sesión con la cuenta de demo creada por el seed:
  - Email: `demo@buzzloop.app`
  - Contraseña: `demo1234`

## 3. Qué incluye

- **Marketing**: landing page y página de precios (`/`, `/pricing`).
- **Autenticación**: registro/login con email y contraseña (NextAuth,
  credenciales + JWT).
- **Multi-tenant**: cada cuenta pertenece a una `Organization`, con roles
  (Owner, Admin, Editor, Viewer) y una tabla `Membership`. Todas las
  consultas están filtradas por organización.
- **Calendario de contenido**: crear, listar y eliminar publicaciones,
  asociarlas a varias redes sociales y verlas en una vista de mes.
- **Analítica**: gráficas de seguidores, interacciones por red y audiencia,
  calculadas a partir de la tabla `DailyMetric`.
- **Anuncios**: tabla de campañas con presupuesto, gasto, CPC, conversiones
  y ROAS aproximado.
- **Informes**: tabla resumen de los últimos 30 días con exportación a CSV
  (funciona ya, sin backend adicional).
- **Facturación**: página de planes conectada a Stripe Checkout y al
  Portal de Cliente, con webhook para mantener sincronizado el plan.
- **Equipo**: invitar miembros por email (genera un enlace para compartir),
  aceptar invitación, quitar miembros.
- **Conexiones**: alta/baja de cuentas de red social en **modo demo** (crea
  datos de ejemplo al conectar).

## 4. Qué es necesario para "salir a producción" de verdad

Este proyecto es una base funcional completa, pero para venderlo como un
producto real con clientes de pago necesitas configurar servicios externos
que solo tú puedes dar de alta (cada uno requiere una cuenta y unas
credenciales propias):

### Base de datos de producción
El esquema (`prisma/schema.prisma`) ya usa Postgres. La guía
[DEPLOY.md](./DEPLOY.md) explica cómo crear el proyecto en Supabase (región
Irlanda) y conectarlo; las migraciones se aplican solas en cada despliegue
(`prisma migrate deploy`, ver `Dockerfile`).

### Pagos y suscripciones (Stripe)
1. Crea una cuenta en https://dashboard.stripe.com
2. Crea un producto y un precio recurrente para cada plan (Starter, Pro,
   Business) y copia sus `price_id` en `STRIPE_PRICE_STARTER`,
   `STRIPE_PRICE_PRO`, `STRIPE_PRICE_BUSINESS`.
3. Copia `STRIPE_SECRET_KEY` y `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` desde el
   dashboard.
4. Configura un endpoint de webhook apuntando a
   `https://tu-dominio.com/api/stripe/webhook`, suscrito a
   `checkout.session.completed`, `customer.subscription.updated` y
   `customer.subscription.deleted`, y copia el `STRIPE_WEBHOOK_SECRET`.
5. Cuando termines las pruebas, cambia las claves de test por las claves
   "live".

### Conectar redes sociales de verdad (publicar y sincronizar datos reales)
Ahora mismo "Conectar cuenta" crea una cuenta de **demostración** con datos
inventados. Para publicar y leer estadísticas reales, cada red social exige
registrar una app de desarrollador y obtener acceso vía OAuth:

- **Meta (Instagram/Facebook)**: https://developers.facebook.com — requiere
  una app en modo "Business" y, para Instagram, una cuenta profesional
  vinculada a una página de Facebook.
- **X (Twitter)**: https://developer.x.com
- **LinkedIn**: https://www.linkedin.com/developers
- **TikTok**: https://developers.tiktok.com
- **YouTube / Google**: https://console.cloud.google.com (API de YouTube
  Data)

El esquema (`SocialAccount.accessToken`) y las variables en `.env.example`
ya están preparados para guardar esas credenciales; falta implementar el
flujo OAuth de cada proveedor y sustituir las funciones en
`src/server/actions/social-accounts.ts` por llamadas reales a cada API.

### Envío de emails (invitaciones de equipo, recuperación de contraseña)
Ahora mismo las invitaciones generan un enlace que copias y envías tú a
mano. Para enviarlas automáticamente, integra un proveedor como Resend,
Postmark o SendGrid en `src/server/actions/team.ts`.

### Dominio y despliegue
El proyecto incluye `Dockerfile`, `fly.toml` y un workflow de GitHub
Actions listos para desplegar en Fly.io (región Ámsterdam) conectado a
Supabase (región Irlanda) — ver [DEPLOY.md](./DEPLOY.md) para el paso a
paso completo, sin ejecutar nada en local. También es un Next.js estándar,
así que funciona igual en Vercel, Railway, Render o cualquier proveedor
compatible; recuerda configurar todas las variables de `.env.example` en el
entorno de producción.

## 5. Estructura del proyecto

```
Dockerfile / fly.toml        Imagen y configuración de despliegue (Fly.io)
.github/workflows/deploy.yml Despliegue automático en cada push a main
DEPLOY.md                    Guía paso a paso: Fly.io (Ámsterdam) + Supabase (Irlanda)
prisma/schema.prisma         Modelo de datos (multi-tenant, Postgres)
prisma/seed.ts               Organización de demostración
src/lib/                     Prisma, auth, Stripe, planes, datos mock
src/server/actions/          Server actions (posts, cuentas, equipo, org)
src/components/ui/           Componentes de interfaz reutilizables
src/components/charts/       Gráficas (recharts)
src/app/                     Páginas (landing, auth, dashboard, API routes)
```

## 6. Comandos útiles

```bash
npm run dev          # servidor de desarrollo
npm run build        # build de producción
npm run start         # servir el build de producción
npm run db:studio     # explorador visual de la base de datos
npm run lint          # linter
```
