# syntax=docker/dockerfile:1

FROM node:20-alpine AS base
# Prisma necesita OpenSSL presente en la imagen Alpine para cargar su motor.
RUN apk add --no-cache openssl

# ---------- deps: instala dependencias ----------
FROM base AS deps
WORKDIR /app
COPY package.json ./
COPY prisma ./prisma
RUN npm install

# ---------- builder: genera el cliente de Prisma y compila Next.js ----------
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN npx prisma generate
RUN npm run build

# ---------- runner: imagen final, mínima ----------
FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN addgroup --system --gid 1001 nodejs \
  && adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/node_modules/.prisma ./node_modules/.prisma
COPY --from=builder /app/node_modules/@prisma ./node_modules/@prisma
COPY --from=builder /app/node_modules/prisma ./node_modules/prisma
COPY --from=builder /app/node_modules/.bin/prisma ./node_modules/.bin/prisma

USER nextjs

EXPOSE 3000
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

# Sincroniza el esquema con la base de datos (crea/actualiza las tablas
# directamente desde schema.prisma, sin necesidad de archivos de migración)
# y arranca el servidor. Se invoca Prisma por su ruta real (no por el atajo
# .bin) para que encuentre sus archivos internos (wasm, etc.).
#
# IMPORTANTE: sin --accept-data-loss a propósito. Con Fly.io parando y
# arrancando la máquina automáticamente (auto_stop_machines), este comando
# se ejecuta en CADA arranque, no solo al desplegar. Con --accept-data-loss,
# cualquier cambio de esquema que requiriera borrar una columna o tabla se
# aplicaba en silencio. Sin ese flag, Prisma se niega a hacer cambios
# destructivos y sigue arrancando el servidor igual (con el esquema tal
# como estaba) en vez de arriesgar los datos de los usuarios.
CMD ["sh", "-c", "node ./node_modules/prisma/build/index.js db push --skip-generate || echo 'db push omitido (requeriria perdida de datos, revisar migraciones a mano)'; node server.js"]
