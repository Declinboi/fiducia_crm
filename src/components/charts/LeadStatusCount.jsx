import React, { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
// import { Switch } from "@/components/ui/switch";

const initialData = [
  { name: "Pending", value: 98345 },
  { name: "Completed", value: 44345 },
  { name: "Rework", value: 12345 },
];


const LeadStatusCount = () => {
  const [isDescending, setIsDescending] = useState(true);
  const sortedData = [...initialData].sort((a, b) => isDescending ? b.value - a.value : a.value - b.value);

  return (
    <>
      <div className="flex flex-col lg:flex-row justify-between items-center w-full gap-4">
        <h2 className="text-xl font-semibold">Lead status by count</h2>
        <div className="flex items-center gap-4">
          <span className={`text-sm font-medium ${isDescending ? 'text-black' : 'text-gray-400'}`}>Highest to lowest</span>
          {/* <Switch checked={isDescending} onCheckedChange={() => setIsDescending(!isDescending)} /> */}
          <span className={`text-sm font-medium ${!isDescending ? 'text-black' : 'text-gray-400'}`}>Lowest to highest</span>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart layout="vertical" data={sortedData} margin={{ left: 40 }}>
          <XAxis type="number" tick={{ fill: "#A0AEC0" }} />
          <YAxis axisLine={false} tickLine={false} type="category" dataKey="name" tick={{ fill: "#4A5568" }} />
          <Tooltip />
            <Bar dataKey="value" fill="url(#dots)" radius={[20, 20, 20, 20]} />
        
            <defs>
                <pattern id="dots" patternUnits="userSpaceOnUse" width="10" height="10">
                <rect width="10" height="10" fill="#4891ED" />
                <circle cx="2" cy="2" r="2" fill="#143EE0" />
                </pattern>
            </defs>
        </BarChart>
      </ResponsiveContainer>
    </>
  );
};

export default LeadStatusCount


