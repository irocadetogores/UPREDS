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
# y arranca el servidor. No bloquea el arranque si aún no hay DATABASE_URL.
CMD ["sh", "-c", "./node_modules/.bin/prisma db push --skip-generate --accept-data-loss || echo 'db push omitido (sin DATABASE_URL todavia)'; node server.js"]
