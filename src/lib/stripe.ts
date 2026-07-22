import Stripe from "stripe";

let stripeSingleton: Stripe | null = null;

// Lazy init: evita que la app rompa en build/demo si aún no se han
// configurado las claves reales de Stripe en .env
export function getStripe(): Stripe {
  if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error(
      "STRIPE_SECRET_KEY no está configurada. Añade tus claves de Stripe en .env para activar los pagos reales."
    );
  }
  if (!stripeSingleton) {
    stripeSingleton = new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: "2024-06-20",
    });
  }
  return stripeSingleton;
}
