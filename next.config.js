/** @type {import('next').NextConfig} */

function resolveAllowedOrigins() {
  const origins = ["localhost:3000"];
  if (process.env.NEXT_PUBLIC_APP_URL) {
    try {
      origins.push(new URL(process.env.NEXT_PUBLIC_APP_URL).host);
    } catch {
      // ignora URLs mal formadas en tiempo de build
    }
  }
  return origins;
}

const nextConfig = {
  output: "standalone",
  experimental: {
    serverActions: {
      allowedOrigins: resolveAllowedOrigins(),
    },
  },
};

module.exports = nextConfig;
