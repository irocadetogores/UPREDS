"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip, Legend } from "recharts";

export interface AudienceSlice {
  network: string;
  followers: number;
}

const COLORS = ["#3358ff", "#5c7dff", "#9fb3ff", "#2440db", "#c3d0ff", "#1b30ad"];

export function AudiencePieChart({ data }: { data: AudienceSlice[] }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <PieChart>
        <Pie data={data} dataKey="followers" nameKey="network" innerRadius={60} outerRadius={95} paddingAngle={2}>
          {data.map((_, index) => (
            <Cell key={index} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 13 }} />
        <Legend wrapperStyle={{ fontSize: 12 }} />
      </PieChart>
    </ResponsiveContainer>
  );
}
