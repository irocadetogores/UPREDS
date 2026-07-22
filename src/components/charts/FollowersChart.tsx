"use client";

import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";

export interface FollowersPoint {
  date: string;
  followers: number;
}

export function FollowersChart({ data }: { data: FollowersPoint[] }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={data} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" className="stroke-slate-100 dark:stroke-slate-800" />
        <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="currentColor" className="text-slate-400" />
        <YAxis tick={{ fontSize: 12 }} stroke="currentColor" className="text-slate-400" />
        <Tooltip
          contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 13 }}
          labelStyle={{ fontWeight: 600 }}
        />
        <Line type="monotone" dataKey="followers" stroke="#3358ff" strokeWidth={2.5} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}
