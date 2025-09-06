import React from "react";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import ArrowTopButton from "../arrow-top-button/ArrowTopButton";
import { useLocation } from "react-router-dom";

const LeadStatusBreakdownChart = ({ title }) => {
  const path = useLocation()

  const data = [
    { name: "New leads", value: 35, color: "#5285F2" },
    { name: "Pending leads", value: 35, color: "#FFC444" },
    { name: "Overdue leads", value: 15, color: "#6D9F71" },
    { name: "Rework leads", value: 40, color: title === "Lead Status Breakdown" ? "#77077B" : "#00796B" },
  ];

  const total = data.reduce((acc, item) => acc + item.value, 0);

  const renderLegend = (props) => {
    const { payload } = props;

    return (
      <ul className="flex gap-2.5 flex-wrap w-full items-center">
        {
          payload.map((entry, index) => (
            <li key={`item-${index}`} className="flex gap-2 items-center font-outfit text-light-text">
              <span className="size-2 rounded-xs" style={{ backgroundColor: entry.color }}></span>
              <span>
                {entry.value}
              </span>
              <span>
                {entry.payload.value}%
              </span>
            </li>
          ))
        }
      </ul>
    );
  }

  return (
    <div className="w-full flex flex-col items-center h-full">
      <div className="flex justify-between items-center w-full mb-4">
        <h2 className="text-2xl font-medium text-light-text">{title}</h2>
        {(path.pathname === "/dashboard/legal" || path.pathname === "/dashboard/operations-inputter") && <ArrowTopButton />}
      </div>
      <PieChart width={350} height={450} className="!w-full">
        <Pie
          data={data}
          cx={175}
          cy={175}
          innerRadius={70}
          outerRadius={160}
          fill="#8884d8"
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip />
        <Legend align="left" iconSize={8} iconType="square" wrapperStyle={{ left: 0, width: "100%" }} content={renderLegend}  />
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



export default LeadStatusBreakdownChart;
