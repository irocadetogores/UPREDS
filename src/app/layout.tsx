import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/Providers";

const appName = process.env.NEXT_PUBLIC_APP_NAME || "SocialSuite";

export const metadata: Metadata = {
  title: `${appName} — Gestión de redes sociales, analítica y anuncios`,
  description:
    "Programa contenido, analiza el rendimiento y gestiona tus campañas de anuncios en todas tus redes sociales desde un solo lugar.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
