"use client";

import { Button } from "@/components/ui/Button";

interface ReportRow {
  network: string;
  handle: string;
  followersStart: number;
  followersEnd: number;
  growthPct: number;
  impressions: number;
  engagements: number;
  clicks: number;
}

export function ExportCsvButton({ rows }: { rows: ReportRow[] }) {
  function handleExport() {
    const headers = [
      "Red",
      "Cuenta",
      "Seguidores (inicio)",
      "Seguidores (fin)",
      "Crecimiento %",
      "Impresiones",
      "Interacciones",
      "Clics",
    ];
    const lines = rows.map((r) =>
      [r.network, r.handle, r.followersStart, r.followersEnd, r.growthPct.toFixed(2), r.impressions, r.engagements, r.clicks].join(",")
    );
    const csv = [headers.join(","), ...lines].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `informe-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <Button variant="outline" onClick={handleExport}>
      Exportar CSV
    </Button>
  );
}
