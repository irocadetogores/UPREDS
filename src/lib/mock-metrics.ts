// Generador determinista de métricas de demostración.
// Se usa para poblar (seed) organizaciones nuevas y para el modo "demo" de venta,
// de forma que el producto se vea lleno de datos desde el primer momento.
// Cuando se conecten cuentas reales vía OAuth, estas filas se sustituyen por
// datos reales sincronizados desde la API de cada red social.

export interface GeneratedDailyMetric {
  date: Date;
  followers: number;
  impressions: number;
  engagements: number;
  clicks: number;
}

// PRNG simple con semilla para que los datos de demo sean reproducibles.
function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function generateDailyMetrics(
  days: number,
  baseFollowers: number,
  seed: number
): GeneratedDailyMetric[] {
  const rand = mulberry32(seed);
  const metrics: GeneratedDailyMetric[] = [];
  let followers = baseFollowers;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);

    const growth = Math.round(baseFollowers * 0.002 * (0.5 + rand()));
    followers += growth;

    const impressions = Math.round(followers * (0.8 + rand() * 0.6));
    const engagements = Math.round(impressions * (0.02 + rand() * 0.05));
    const clicks = Math.round(engagements * (0.1 + rand() * 0.2));

    metrics.push({ date, followers, impressions, engagements, clicks });
  }

  return metrics;
}
