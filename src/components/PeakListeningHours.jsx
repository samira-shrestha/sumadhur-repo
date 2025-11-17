import React from "react";
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const listeningData = [
  { name: "12AM", value: 95 },
  { name: "6AM", value: 79 },
  { name: "10AM", value: 50 },
  { name: "2PM", value: 84 },
  { name: "5PM", value: 92 },
  { name: "9AM", value: 70 },
];

export default function PeakListeningHours() {
  return (
    <div className="bg-[#F3F3F3] rounded-2xl p-5 shadow-sm border hover:shadow-md transition-shadow">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-green-700 font-medium text-[20px]">
          Peak Listening Hours
        </h3>
        <button className="bg-black text-white text-[14px] px-3 py-1 rounded-md">
          This Month
        </button>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <ComposedChart data={listeningData}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="name" tick={{ fill: "#555", fontSize: 12 }} />
          <YAxis tick={{ fill: "#555", fontSize: 12 }} />
          <Tooltip />
          <Legend
            verticalAlign="bottom"
            height={0}
            wrapperStyle={{ fontSize: 12 }}
          />
          <Bar dataKey="value" fill="#40A641" barSize={35} radius={[4, 4, 0, 0]} />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#166534"
            strokeWidth={2}
            dot={{ r: 4, fill: "#145B15" }}
            activeDot={{ r: 6 }}
            name="Top Audio Content"
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
