import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#e53935", "#111110", "#f4d03f"];

export default function DepartmentPieChart({ analytics }) {
  const data = [
    {
      name: "Finance",
      value: analytics.finance_tickets || 0,
    },
    {
      name: "Support",
      value: analytics.support_tickets || 0,
    },
    {
      name: "Logistics",
      value: analytics.logistics_tickets || 0,
    },
  ];

  return (
    <div className="brut p-6" data-testid="dept-pie-card">
      <div className="mb-4 flex items-baseline justify-between">
        <div>
          <div className="overline opacity-70">Distribution</div>

          <h2 className="font-display text-2xl tracking-tighter">
            By Department
          </h2>
        </div>

        <div className="font-mono text-xs uppercase tracking-[0.2em] opacity-60">
          FIG · 01
        </div>
      </div>

      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              outerRadius={110}
              innerRadius={55}
              paddingAngle={2}
              stroke="#111110"
              strokeWidth={2}
              label={({ name, value }) => `${name} · ${value}`}
            >
              {data.map((_, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>

            <Tooltip
              contentStyle={{
                border: "2px solid #111110",
                borderRadius: 0,
                boxShadow: "3px 3px 0 0 #111110",
                fontFamily: "JetBrains Mono, monospace",
                fontSize: 12,
              }}
            />

            <Legend
              wrapperStyle={{
                fontFamily: "JetBrains Mono, monospace",
                fontSize: 11,
                textTransform: "uppercase",
                letterSpacing: "0.15em",
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}