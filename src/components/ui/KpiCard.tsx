import { Card, CardContent } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

interface KpiCardProps {
  label: string;
  value: string;
  delta?: string;
  deltaTone?: "up" | "down" | "neutral";
}

export function KpiCard({ label, value, delta, deltaTone = "neutral" }: KpiCardProps) {
  return (
    <Card>
      <CardContent className="pt-5">
        <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
        <div className="mt-2 flex items-end justify-between">
          <span className="text-2xl font-semibold text-slate-900 dark:text-white">{value}</span>
          {delta && (
            <span
              className={cn(
                "text-xs font-medium",
                deltaTone === "up" && "text-emerald-600",
                deltaTone === "down" && "text-red-600",
                deltaTone === "neutral" && "text-slate-400"
              )}
            >
              {delta}
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
