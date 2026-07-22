"use client";

import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";

export interface EngagementBar {
  network: string;
  engagements: number;
}

export function EngagementBarChart({ data }: { data: EngagementBar[] }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" className="stroke-slate-100 dark:stroke-slate-800" />
        <XAxis dataKey="network" tick={{ fontSize: 12 }} stroke="currentColor" className="text-slate-400" />
        <YAxis tick={{ fontSize: 12 }} stroke="currentColor" className="text-slate-400" />
        <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 13 }} />
        <Bar dataKey="engagements" fill="#5c7dff" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
