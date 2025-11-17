import React from "react";
import { PieChart, Pie, Cell, Legend } from "recharts";

const data = [
  { name: "Audiobooks", value: 44 },
  { name: "Interviews", value: 23 },
  { name: "Hymns", value: 16 },
  { name: "Podcast", value: 30 },
];

const COLORS = ["#145B15", "#40A641", "#9FD3A0", "#79C17A"];

 
const renderLegend = (props) => {
  const { payload } = props;  

  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <ul className="flex flex-wrap justify-center mt-4 gap-3">
      {payload.map((entry, index) => {
        const item = data.find((d) => d.name === entry.value);
        
       

        const percent = ((item.value / total) * 100).toFixed(0);    

        return (
          <li key={index} className="flex items-center gap-2">
          
            <span
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: entry.color }}
            ></span>

           
            <span className="text-black text-[14px]">
              {entry.value} - {percent}%
            </span>
          </li>
        );
      })}
    </ul>
  );
};

export default function MostListenedChart() {
  return (
    <div className="bg-[#F3F3F3] p-6 rounded-xl shadow-sm border hover:shadow-md transition-shadow h-[520px]">
      <div className="flex gap-2 items-center mb-4">
        <h2 className="text-primary font-medium text-[24px]">Most Listened</h2>
        <select className="bg-black text-white px-2 py-1 rounded text-[18px]">
          <option>Categories</option>
        </select>
      </div>
      <PieChart
        width={330}
        height={340}
        className="w-full h-full flex justify-center items-center flex-col"
      >
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={120}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Legend content={renderLegend} />
      </PieChart>
    </div>
  );
}
