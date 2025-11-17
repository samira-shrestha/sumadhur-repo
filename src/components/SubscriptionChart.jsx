import React from "react";
import { PieChart, Pie, Cell,Legend } from "recharts";

const data = [
  { name: "Free User", value: 80 },
  { name: "Suscribed User", value: 30 },
];
const COLORS = ["#40A641", "#145B15"];

export default function SubscriptionChart() {
  return (
    <div className="bg-[#F3F3F3] h-[400px] p-6 rounded-xl shadow-sm border hover:shadow-md transition-shadow">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-green-600 font-semibold text-lg">Subscription</h2>
        <select className="bg-black text-white px-2 py-1 rounded text-[14px]">
          <option>This Week</option>
        </select>
      </div>

      <div className="flex flex-col items-center">
        <PieChart width={250} height={250}>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius="70"
            outerRadius="100"
            startAngle={90}
            endAngle={450}
            paddingAngle={2}
          >
             {data.map((entry,index) =>(
           <Cell
             key={'cell -${index}'}
             fill={COLORS[index % COLORS.length]}
             />
        ))}
        </Pie>
        </PieChart>
         
      </div>

      <div className="flex justify-center gap-6 mt-4 text-sm">
        <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-[#15803D] rounded-full"></span>
            <span className="text-gray-600">Free User</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-[#86EFAC] rounded-full"></span>
            <span className="text-gray-600">Subscribed User</span>
          </div>
        </div>
    </div>
  );
}
