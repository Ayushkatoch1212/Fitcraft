"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const data = [
  {
    month: "Jan",
    revenue: 5000,
  },
  {
    month: "Feb",
    revenue: 8000,
  },
  {
    month: "Mar",
    revenue: 12000,
  },
  {
    month: "Apr",
    revenue: 15000,
  },
];

export default function AdminRevenueChart() {
  return (
    <div className="h-[400]">

      <ResponsiveContainer>
    
        <LineChart data={data}>

          <XAxis dataKey="month" />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="revenue"
          />

        </LineChart>

      </ResponsiveContainer>

    </div>
  );
}