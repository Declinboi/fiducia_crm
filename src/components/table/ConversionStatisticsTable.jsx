import React from "react";
import { conversionStats } from "../../constants/conversionStatistics";
import { PiChartLineDown, PiChartLineUp } from "react-icons/pi";

const TrendIcon = ({ trend }) => {
  return (
    <div
      className={`flex items-center gap-2 px-3 py-1 text-[.875rem] leading-[17.64px] text-gray-twenty-four font-normal font-outfit`}
    >
      <div className={`w-8 h-8 rounded-xl border p-2 flex justify-center items-center ${trend === 'increase' ? 'border-green-border bg-green-two' : 'border-red-text bg-red-status'}`}>
        {trend === "increase" ? <PiChartLineUp size={30} className="text-green-500" /> : <PiChartLineDown size={30} className="text-red-500" />}
      </div>
      {trend} last month
    </div>
  );
};

const ConversionStatisticsTable = () => {
  return (
    <div className="w-full relative">
        <div className="w-full overflow-auto">
            <table className="w-full min-w-[700px] shadow-md">
                <thead className="h-[59px] w-full">
                    <tr className="text-left">
                        <th className="bg-gray-background-two rounded-tl-2xl rounded-bl-2xl px-6 py-3 font-medium text-table-header font-outfit leading-[16.2px] text-[.875rem] border-r border-gray-200">Metric</th>
                        <th className="bg-gray-background-two px-6 py-3 font-medium text-table-header font-outfit leading-[16.2px] text-[.875rem] border-r border-gray-200">Metric Value</th>
                        <th className="bg-gray-background-two rounded-tr-2xl rounded-br-2xl px-6 py-3 text-table-header font-outfit font-normal text-[.875rem] leading-[17.64px]">Indicator Trend</th>
                    </tr>
                </thead>
                <tbody>
                {conversionStats.map((stat) => (
                    <tr key={stat.id} className="text-[.875rem] leading-[17.64px] font-normal font-outfit text-light-text">
                        <td className="px-6 py-4 border-r border-gray-200">{stat.metric}</td>
                        <td className="px-6 py-4 border-r border-gray-200">{stat.value}</td>
                        <td className="px-6 py-4">
                            <TrendIcon trend={stat.trend} />
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    </div>
  );
};

export default ConversionStatisticsTable;

