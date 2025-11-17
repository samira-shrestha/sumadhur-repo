import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const data = [
  { name: "April", uv: 30 },
  { name: "May", uv: 50 },
  { name: "June", uv: 91 },
  { name: "July", uv: 70 },
];

export default function Chart() {
  return (
    <div className="bg-[#F3F3F3] rounded-xl p-5 h-[400px] shadow-sm border hover:shadow-md transition-shadow">
      <div className="flex justify-between mb-[30px]">
        <h3 className="text-primary font-medium text-[24px]">User Growth</h3>
        <span className="text-sm text-gray-400">2026</span>
      </div>

      <ResponsiveContainer width="100%" height="250">
      
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />

          <defs>
            <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#22c55e" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
            </linearGradient>
          </defs>

          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />

          <Area
            type="monotone"
            dataKey="uv"
            stroke="#16a34a"
            strokeWidth={2}
            fill="url(#colorUv)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
