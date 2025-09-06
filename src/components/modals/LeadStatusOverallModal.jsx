import React, { useState } from "react";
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
import Pagination from "../pagination/Pagination";

const allData = [
  { name: "Shola", pending: 150000, completed: 120000, rework: 170000 },
  { name: "Shine", pending: 130000, completed: 110000, rework: 90000 },
  { name: "Ayra", pending: 100000, completed: 110000, rework: 100000 },
  { name: "Lawrence", pending: 80000, completed: 75000, rework: 60000 },
  { name: "Funmi", pending: 70000, completed: 65000, rework: 50000 },
  { name: "Shola", pending: 90000, completed: 85000, rework: 70000 },
  { name: "Shine", pending: 75000, completed: 70000, rework: 50000 },
  { name: "Ayra", pending: 120000, completed: 100000, rework: 95000 },
  { name: "Lawrence", pending: 40000, completed: 35000, rework: 30000 },
  { name: "Funmi", pending: 45000, completed: 40000, rework: 35000 }
];

const itemsPerPage = 13;
const totalPages = Math.ceil(allData.length / itemsPerPage);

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

const LeadStatusOverallModal = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentData = allData.slice(indexOfFirstItem, indexOfLastItem);

  return (
    <div className="w-full">
      <ResponsiveContainer width="100%" height={520}>
        <BarChart data={currentData} barSize={50}>
          <XAxis dataKey="name" tick={{ fill: "#667085", fontSize: 12 }} />
          <YAxis tick={{ fill: "#000", fontSize: 12 }} axisLine={false} tickLine={false} domain={[0, 500000]} tickCount={6} />
          <Tooltip content={<CustomTooltip />} />
          <CartesianGrid strokeDasharray="0" stroke="#F2F4F7" vertical={false} />
          <Legend wrapperStyle={{ bottom: -10, fontSize: 12 }} />
          
          {/* Stacked Bars */}
          <Bar dataKey="pending" stackId="a" fill="#101828" barSize={70} />
          <Bar dataKey="completed" stackId="a" fill="#1560BD" barSize={70} />
          <Bar dataKey="rework" stackId="a" fill="#99D18C" radius={[8, 8, 0, 0]} barSize={70} />
        </BarChart>
      </ResponsiveContainer>

      {/* Pagination */}
      <div className='absolute right-8 bottom-8 flex justify-center items-center gap-2 text-[.75rem] font-medium px-4 py-1'>
        <button disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)}  className='text-table-highlights duration-200 hover:underline cursor-pointer'>Previous</button>
        <div className='flex justify-center items-center gap-2'>
          <div className='w-[23px] font-medium text-[.75rem] leading-[15.9px] text-black h-[32px] p-2 gap-2.5 flex justify-center items-center rounded-3xl bg-table-pagination/[15%]'>1</div>
          <div className='w-[23px] font-medium text-[.75rem] leading-[15.9px] text-black h-[32px] p-2 gap-2.5 flex justify-center items-center rounded-3xl bg-table-pagination/[15%]'>2</div>
          <div className='w-[23px] font-medium text-[.75rem] leading-[15.9px] text-black h-[32px] p-2 gap-2.5 flex justify-center items-center rounded-3xl bg-table-pagination/[15%]'>3</div>
          <div className='w-[23px] font-medium text-[.75rem] leading-[15.9px] text-black h-[32px] p-2 gap-2.5 flex justify-center items-center rounded-3xl bg-table-pagination/[15%]'>...</div>
        </div>
        <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(currentPage + 1)} className='text-table-highlights duration-200 hover:underline cursor-pointer'>Next</button>
      </div>
      {/* <div style={{ textAlign: "center", marginTop: 20 }}>
        <button disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)} style={{ marginRight: 10 }}>
          Previous
        </button>
        {[...Array(totalPages)].map((_, index) => (
          <button key={index} onClick={() => setCurrentPage(index + 1)} style={{ margin: "0 5px", fontWeight: currentPage === index + 1 ? "bold" : "normal" }}>
            {index + 1}
          </button>
        ))}
        <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(currentPage + 1)} style={{ marginLeft: 10 }}>
          Next
        </button>
      </div> */}
    </div>
  );
};

export default LeadStatusOverallModal;
