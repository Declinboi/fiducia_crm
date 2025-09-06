import React from "react";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const LeadsByStatus = ({  }) => {
  const data = [
    { name: "Rework leads", value: 40, color: "#101828" },
    { name: "New leads", value: 35, color: "#5285F2" },
    { name: "Overdue leads", value: 35, color: "#4ECC4E" },
    { name: "Pending leads", value: 15, color: "#FFC444" },
  ];

  const total = data.reduce((acc, item) => acc + item.value, 0);

  return (
    <div className="w-full flex flex-col justify-center items-center h-full">
      <PieChart width={371} height={450}>
        <Pie
          data={data}
          cx={175}
          cy={175}
          innerRadius={70}
          outerRadius={160}
          fill="#8884d8"
          paddingAngle={2}
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
        <text
          x={185}
          y={180}
          textAnchor="middle"
          dominantBaseline="middle"
          className="text-xl font-bold"
        >
          {total}K
        </text>
        <text
          x={185}
          y={200}
          textAnchor="middle"
          dominantBaseline="middle"
          className="text-sm"
        >
          (100%)
        </text>
      </PieChart>
    </div>
  );
};



export default LeadsByStatus;
