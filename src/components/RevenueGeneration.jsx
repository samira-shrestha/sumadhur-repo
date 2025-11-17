import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "April", rg: 35, sales: 50, users: 80, profit: 20 },
  { name: "May", rg: 65, sales: 70, users: 100, profit: 50 },
  { name: "June", rg: 95, sales: 40, users: 90, profit: 35 },
  { name: "July", rg: 25, sales: 85, users: 60, profit: 45 },
];

export default function Chart() {
  return (
    <div className="bg-[#F3F3F3] rounded-xl p-5 shadow-sm border hover:shadow-md transition-shadow h-[400px]">
      <div className="flex justify-between mb-[30px]">
        <h3 className="text-primary font-medium text-[24px]">Revenue Growth</h3>
        <span className="text-sm text-gray-400">View Detail</span>
      </div>

       
      <ResponsiveContainer width="100%" height={260}>
        <LineChart
          data={data}
          margin={{
            top: 5,
            right: 20,
            left: 10,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
           
          <Line type="monotone" dataKey="rg" stroke="#008001" name="Revenue Growth" />
          <Line type="monotone" dataKey="sales" stroke="#6FD195" name="Sales" />
          <Line type="monotone" dataKey="users" stroke="#FFAE4C" name="Users" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
