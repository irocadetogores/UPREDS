# Despliegue en Europa: Fly.io (Ámsterdam) + Supabase (Irlanda)

Esta guía despliega Buzzloop sin ejecutar nada en tu ordenador: el build
y el hosting corren en Fly.io, la base de datos en Supabase, y el
despliegue automático en GitHub Actions (todo en la nube).

Los pasos marcados con 👤 solo los puedes hacer tú (crear cuentas, pagar,
confirmar) — por seguridad, no puedo crear cuentas ni introducir datos de
pago en tu nombre. El resto ya está preparado en el repositorio.

## 1. Base de datos — Supabase (región Irlanda)

👤 1. Crea una cuenta en https://supabase.com
👤 2. "New project" → elige la organización → **Region: West EU (Ireland)**
👤 3. Guarda la contraseña de la base de datos que te pida (la necesitarás en
   el paso 3).
👤 4. Cuando el proyecto esté listo: **Project Settings → Database →
   Connection string**. Copia:
   - La cadena en modo **Transaction (puerto 6543)** → será tu `DATABASE_URL`
   - La cadena en modo **Session/Direct (puerto 5432)** → será tu `DIRECT_URL`

## 2. Hosting — Fly.io (región Ámsterdam)

👤 1. Crea una cuenta en https://fly.io (pide una tarjeta para verificar,
   pero el plan Hobby cubre esta app sin coste en uso ligero).
👤 2. En el dashboard, crea un **Access Token**: Account → Tokens → "Create
   token" con alcance de despliegue.
👤 3. En tu repositorio de GitHub (el que acabamos de crear): **Settings →
   Secrets and variables → Actions → New repository secret**.
   - Nombre: `FLY_API_TOKEN`
   - Valor: el token que acabas de generar en Fly.io

👤 4. También en Fly.io, crea la app (una única vez) para que `fly.toml`
   tenga dónde desplegar. La forma más sencilla sin instalar nada local es
   usar la consola web de Fly.io: **Dashboard → "Launch App" → "Deploy from
   GitHub repository"** y selecciona el repositorio `buzzloop`. Fly.io
   detectará el `Dockerfile` y el `fly.toml` (región `ams` = Ámsterdam) que ya
   están en el repositorio.

   Si el asistente web te pide región, elige **Amsterdam, Netherlands (ams)**.

## 3. Variables de entorno en Fly.io

👤 En el dashboard de tu app en Fly.io → **Secrets**, añade:

```
DATABASE_URL=<la cadena "Transaction" de Supabase, puerto 6543>
DIRECT_URL=<la cadena "Session/Direct" de Supabase, puerto 5432>
NEXTAUTH_URL=https://buzzloop.fly.dev
NEXTAUTH_SECRET=<genera uno con: openssl rand -base64 32>
NEXT_PUBLIC_APP_URL=https://buzzloop.fly.dev
NEXT_PUBLIC_APP_NAME=Buzzloop
```

Y cuando tengas Stripe listo (ver README, sección "Pagos y suscripciones"):

```
STRIPE_SECRET_KEY=...
STRIPE_WEBHOOK_SECRET=...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=...
STRIPE_PRICE_STARTER=...
STRIPE_PRICE_PRO=...
STRIPE_PRICE_BUSINESS=...
```

## 4. Despliegue automático

A partir de aquí, cada vez que se haga `git push` a la rama `main`, el
workflow `.github/workflows/deploy.yml` construye la imagen Docker y la
despliega en Fly.io automáticamente (usando el `FLY_API_TOKEN` del paso 2).
El propio Dockerfile aplica las migraciones de Prisma (`prisma migrate
deploy`) contra Supabase antes de arrancar el servidor, así que no hace
falta ejecutar nada manualmente tampoco para la base de datos.

Puedes ver el progreso del despliegue en la pestaña **Actions** del
repositorio de GitHub.

## 5. Dominio propio (opcional)

👤 En Fly.io: **Dashboard → tu app → Certificates → Add certificate** con tu
dominio, y añade el registro DNS que te indiquen en el proveedor donde
tengas el dominio. Después actualiza `NEXTAUTH_URL` y `NEXT_PUBLIC_APP_URL`
en los secrets de Fly.io con el nuevo dominio.

## Resumen de por qué esta combinación

- **Fly.io, región `ams`** = Ámsterdam, Países Bajos. La app nunca se ejecuta en tu
  equipo.
- **Supabase, región West EU** = también Irlanda (AWS `eu-west-1`). Tus
  datos y los de tus clientes se almacenan en la UE.
- **GitHub Actions** hace el build y el despliegue en la nube de GitHub, no
  en tu ordenador — solo hiciste `git push` una vez para subir el código.
