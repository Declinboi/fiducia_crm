import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
  CartesianGrid
} from "recharts";

const data = [
  { name: "Shola", pending: 150000, completed: 120000, rework: 170000 },
  { name: "Shine", pending: 130000, completed: 110000, rework: 90000 },
  { name: "Ayra", pending: 100000, completed: 110000, rework: 100000 },
  { name: "Lawrence", pending: 80000, completed: 75000, rework: 60000 },
  { name: "Funmi", pending: 70000, completed: 65000, rework: 50000 }
];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: "#2E4DA7", padding: 10, color: "#fff", borderRadius: 8 }}>
        <p style={{ fontWeight: "bold" }}>{`${payload[0].value.toLocaleString()} leads`}</p>
      </div>
    );
  }
  return null;
};

const LeadStatusOverall = () => {
  return (
    <ResponsiveContainer width="100%" height={460}>
      <BarChart data={data} barSize={50}>
        <XAxis dataKey="name" tick={{ fill: "#667085", fontSize: 12 }} />
        <YAxis tick={{ fill: "#000", fontSize: 12 }} axisLine={false} tickLine={false} />
        <Tooltip content={<CustomTooltip />} />
        <CartesianGrid strokeDasharray="0" stroke="#F2F4F7" vertical={false} />
        <Legend wrapperStyle={{ bottom: -10, fontSize: 12 }} />
        
        {/* Stacked Bars */}
        <Bar dataKey="pending" stackId="a" fill="#101828" barSize={70} />
        <Bar dataKey="completed" stackId="a" fill="#1560BD" barSize={70} />
        <Bar dataKey="rework" stackId="a" fill="#99D18C" radius={[8, 8, 0, 0]} barSize={70} />

      </BarChart>
    </ResponsiveContainer>
  );
};

export default LeadStatusOverall;
