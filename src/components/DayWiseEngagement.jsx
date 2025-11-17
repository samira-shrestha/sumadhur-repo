import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const engagementData = [
  { name: "Sunday", value: 3 },
  { name: "Monday", value: 1 },
  { name: "Tuesday", value: 1.5 },
  { name: "Wednesday", value: 3 },
  { name: "Thursday", value: 2 },
  { name: "Friday", value: 3 },
  { name: "Saturday", value: 4.5 },
];

export default function DayWiseEngagement() {
  return (
    <div className="bg-[#F3F3F3] rounded-2xl p-5 shadow-sm border hover:shadow-md transition-shadow">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-green-700 font-medium text-[20px]">
          Day-wise Engagement
        </h3>
        <button className="bg-black text-white text-[14px] px-3 py-1 rounded-md">
          This Month
        </button>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={engagementData} barSize={40}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="name" tick={{ fill:"black", fontSize:10}} />
          <YAxis tick={{ fill:"black", fontSize: 12 }} ticks={[0, 1, 2, 3, 4, 5]} domain={[0, 5]} />
          <Tooltip />
          <Bar dataKey="value" fill="#22c55e" radius={[0, 0, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
