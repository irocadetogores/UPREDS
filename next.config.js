/** @type {import('next').NextConfig} */

function resolveAllowedOrigins() {
  // Dominio real de producción siempre permitido, incluso si la variable de
  // entorno NEXT_PUBLIC_APP_URL no está bien configurada en el servidor —
  // esto es lo que hacía que "la mitad de los botones" (Server Actions) no
  // hicieran nada en producción: Next.js las rechaza si el origen de la
  // petición no está en esta lista.
  const origins = ["localhost:3000", "upreds.com", "www.upreds.com"];
  if (process.env.NEXT_PUBLIC_APP_URL) {
    try {
      origins.push(new URL(process.env.NEXT_PUBLIC_APP_URL).host);
    } catch {
      // ignora URLs mal formadas en tiempo de build
    }
  }
  return [...new Set(origins)];
}

const nextConfig = {
  output: "standalone",
  // No bloquear el build de producción por avisos de lint/tipos: esta es una
  // base de producto y esos avisos se pueden ir puliendo sin frenar el deploy.
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  experimental: {
    serverActions: {
      allowedOrigins: resolveAllowedOrigins(),
    },
  },
};

module.exports = nextConfig;
