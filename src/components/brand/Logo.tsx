// Logo de UPREDS: 4 barras ascendentes en rojo con remate en flecha/chevron,
// más el wordmark "UPREDS" en azul marino. Sustituye a la 🐝 + "Buzzloop"
// provisional que llevaba la app desde el prototipo inicial.

interface LogoProps {
  className?: string;
  /** Muestra el eslogan "Impulsa tu contenido" debajo del wordmark. */
  withTagline?: boolean;
  /** Oculta el wordmark de texto, dejando solo el icono de barras. */
  iconOnly?: boolean;
  /** "light": wordmark en blanco, para usar sobre fondos oscuros/de color. */
  variant?: "dark" | "light";
}

const RED = "#DC2626";
const NAVY = "#0F1E4D";

export function LogoMark({ className }: { className?: string }) {
  // Icono: 4 barras ascendentes, cada una rematada en una flecha/chevron.
  return (
    <svg
      viewBox="0 0 120 100"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Barra 1 (la más baja) */}
      <rect x="4" y="62" width="16" height="30" rx="3" fill={RED} />
      <path d="M4 58 L12 50 L20 58 L14 58 L14 62 L10 62 L10 58 Z" fill={RED} />

      {/* Barra 2 */}
      <rect x="34" y="46" width="16" height="46" rx="3" fill={RED} />
      <path d="M34 42 L42 34 L50 42 L44 42 L44 46 L40 46 L40 42 Z" fill={RED} />

      {/* Barra 3 */}
      <rect x="64" y="28" width="16" height="64" rx="3" fill={RED} />
      <path d="M64 24 L72 16 L80 24 L74 24 L74 28 L70 28 L70 24 Z" fill={RED} />

      {/* Barra 4 (la más alta) */}
      <rect x="94" y="12" width="16" height="80" rx="3" fill={RED} />
      <path d="M94 8 L102 0 L110 8 L104 8 L104 12 L100 12 L100 8 Z" fill={RED} />
    </svg>
  );
}

export function Logo({ className, withTagline = false, iconOnly = false, variant = "dark" }: LogoProps) {
  const textColor = variant === "light" ? "#FFFFFF" : NAVY;
  return (
    <span className={`inline-flex flex-col ${className ?? ""}`}>
      <span className="inline-flex items-center gap-2">
        <LogoMark className="h-7 w-auto" />
        {!iconOnly && (
          <span className="text-xl font-extrabold tracking-tight" style={{ color: textColor }}>
            UPREDS
          </span>
        )}
      </span>
      {withTagline && !iconOnly && (
        <span className="text-xs font-medium" style={{ color: textColor, opacity: variant === "light" ? 0.85 : 1 }}>
          Impulsa tu contenido
        </span>
      )}
    </span>
  );
}
