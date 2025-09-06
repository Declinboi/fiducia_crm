import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import ArrowTopButton from "../arrow-top-button/ArrowTopButton";
import { useLocation } from "react-router-dom";

const SLAPerformanceChart = () => {
  const path = useLocation();

  const data = [
    { day: "Mon", met: 330000, near: 290000, missed: 260000 },
    { day: "Tue", met: 340000, near: 285000, missed: 255000 },
    { day: "Wed", met: 345000, near: 300000, missed: 260000 },
    { day: "Thu", met: 350000, near: 295000, missed: 265000 },
  ];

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
            </li>
          ))
        }
      </ul>
    );
  }

  return (
    <div className="w-full flex flex-col">
      <div className="flex justify-between items-center w-full mb-4">
        <h2 className="text-2xl font-medium text-light-text">SLA  Performance Tracker</h2>
        {(path.pathname === "/dashboard/legal" || path.pathname === "/dashboard/operations-inputter") && <ArrowTopButton />}
      </div>
      <ResponsiveContainer width={"100%"} height={450}>
        <BarChart className="gap-4" data={data} barGap={12} margin={{ top: 34 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="day" />
          <YAxis width={80} />
          <Tooltip />
          <Legend align="left" verticalAlign="top" iconSize={8} iconType="square" wrapperStyle={{ top: 0  }} content={renderLegend} />
          <Bar dataKey="met" fill="#77077B" name="Met SLA" radius={[10, 10, 0, 0]} barSize={8} />
          <Bar dataKey="near" fill="#5285F2" name="Near SLA" radius={[10, 10, 0, 0]} barSize={8} />
          <Bar dataKey="missed" fill="#6D9F71" name="Missed SLA" radius={[10, 10, 0, 0]} barSize={8} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SLAPerformanceChart;