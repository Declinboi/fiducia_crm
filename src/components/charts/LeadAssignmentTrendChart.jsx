import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const data = [
  { day: "Mon", leads: 100000 },
  { day: "Tue", leads: 250000 },
  { day: "Wed", leads: 200000 },
  { day: "Thu", leads: 310000 }, // Peak value
  { day: "Fri", leads: 50000 },
];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div
        style={{
          background: "#2F80ED",
          color: "#fff",
          padding: "8px 12px",
          borderRadius: "8px",
          fontSize: "14px",
        }}
      >
        {`${payload[0].value.toLocaleString()} leads`}
      </div>
    );
  }
  return null;
};

const LeadAssignmentTrendChart = () => {
  return (
    <ResponsiveContainer width="95%" height={"100%"}>
      <LineChart data={data}>
        <XAxis
          dataKey="day"
          tick={{ fill: "#888" }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          width={80}
          tick={{ fill: "#888" }}
          domain={[0, 50000]}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip content={<CustomTooltip />} />
        <CartesianGrid strokeDasharray="0" stroke="#F2F4F7" vertical={false} />
        <Line
          type="monotone"
          dataKey="leads"
          stroke="#2F80ED"
          strokeWidth={2}
          dot={{ fill: "#2F80ED", r: 5 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default LeadAssignmentTrendChart;
