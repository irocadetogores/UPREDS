import { Card, CardContent } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

interface KpiCardProps {
  label: string;
  value: string;
  delta?: string;
  deltaTone?: "up" | "down" | "neutral";
  icon?: string;
}

export function KpiCard({ label, value, delta, deltaTone = "neutral", icon }: KpiCardProps) {
  return (
    <Card className="group relative overflow-hidden hover:shadow-soft">
      <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-brand-gradient opacity-[0.07] blur-2xl transition-opacity group-hover:opacity-[0.14]" />
      <CardContent className="pt-5">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
          {icon && (
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-base dark:bg-brand-900/30">
              {icon}
            </span>
          )}
        </div>
        <div className="mt-3 flex items-end justify-between">
          <span className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            {value}
          </span>
          {delta && (
            <span
              className={cn(
                "inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-semibold",
                deltaTone === "up" && "bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400",
                deltaTone === "down" && "bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400",
                deltaTone === "neutral" && "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
              )}
            >
              {deltaTone === "up" && "▲"}
              {deltaTone === "down" && "▼"}
              {delta}
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
