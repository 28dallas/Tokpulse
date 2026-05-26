"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { WeeklyStat } from "@/lib/types";

export function GrowthChart({ data }: { data: WeeklyStat[] }) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ left: -18, right: 8, top: 8, bottom: 0 }}>
          <defs>
            <linearGradient id="views" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#6c63ff" stopOpacity={0.55} />
              <stop offset="100%" stopColor="#6c63ff" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(255,255,255,.07)" vertical={false} />
          <XAxis dataKey="week" tick={{ fill: "#9aa3b2", fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: "#9aa3b2", fontSize: 12 }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{
              background: "#0f1117",
              border: "1px solid rgba(255,255,255,.1)",
              borderRadius: 8,
              color: "#fff"
            }}
          />
          <Area type="monotone" dataKey="views" stroke="#6c63ff" strokeWidth={3} fill="url(#views)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
