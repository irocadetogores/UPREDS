export type PlanId = "FREE" | "STARTER" | "PRO" | "BUSINESS";

export interface PlanDefinition {
  id: PlanId;
  name: string;
  priceMonthly: number;
  priceEnvVar?: string;
  description: string;
  features: string[];
  highlighted?: boolean;
}

export const PLANS: PlanDefinition[] = [
  {
    id: "FREE",
    name: "Gratis",
    priceMonthly: 0,
    description: "Para probar la plataforma sin compromiso.",
    features: [
      "1 red social conectada",
      "10 publicaciones programadas / mes",
      "Analítica básica (7 días)",
      "1 usuario",
    ],
  },
  {
    id: "STARTER",
    name: "Starter",
    priceMonthly: 9.99,
    priceEnvVar: "STRIPE_PRICE_STARTER",
    description: "Para autónomos y pequeños negocios.",
    features: [
      "3 redes sociales conectadas",
      "Publicaciones ilimitadas",
      "Analítica avanzada (90 días)",
      "3 usuarios",
      "Informes exportables",
    ],
  },
  {
    id: "PRO",
    name: "Pro",
    priceMonthly: 19.99,
    priceEnvVar: "STRIPE_PRICE_PRO",
    description: "Para agencias y equipos de marketing.",
    highlighted: true,
    features: [
      "10 redes sociales conectadas",
      "Publicaciones ilimitadas",
      "Analítica avanzada (365 días)",
      "10 usuarios",
      "Módulo de anuncios (Ads)",
      "Informes de marca blanca",
    ],
  },
  {
    id: "BUSINESS",
    name: "Business",
    priceMonthly: 49,
    priceEnvVar: "STRIPE_PRICE_BUSINESS",
    description: "Para agencias con múltiples clientes.",
    features: [
      "Redes sociales ilimitadas",
      "Usuarios ilimitados",
      "Multi-cliente (varias organizaciones)",
      "Módulo de anuncios avanzado",
      "Soporte prioritario",
      "API e integraciones a medida",
    ],
  },
];

export function getPlan(id: PlanId): PlanDefinition {
  return PLANS.find((p) => p.id === id) ?? PLANS[0];
}
