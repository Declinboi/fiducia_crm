import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid } from 'recharts';

const dayData = [
  { day: 'Mon', pending: 320000, completed: 300000, rework: 270000 },
  { day: 'Tue', pending: 300000, completed: 200000, rework: 150000 },
  { day: 'Wed', pending: 100000, completed: 310000, rework: 50000 },
  { day: 'Thu', pending: 200000, completed: 50000, rework: 50000 },
  { day: 'Fri', pending: 150000, completed: 220000, rework: 90000 },
  { day: 'Sat', pending: 120000, completed: 70000, rework: 50000 },
  { day: 'Sun', pending: 250000, completed: 150000, rework: 30000 },
];

const weekData = [
  { week: 'Week 1', pending: 1500000, completed: 1400000, rework: 1300000 },
  { week: 'Week 2', pending: 1300000, completed: 1200000, rework: 1100000 },
  { week: 'Week 3', pending: 1400000, completed: 1350000, rework: 1200000 },
  { week: 'Week 4', pending: 1200000, completed: 1250000, rework: 1000000 },
];

const monthData = [
  { month: 'Jan', pending: 6000000, completed: 5500000, rework: 5000000 },
  { month: 'Feb', pending: 5800000, completed: 5300000, rework: 4900000 },
  { month: 'Mar', pending: 6200000, completed: 5700000, rework: 5100000 },
];

const LeadStatusChart = () => {
  const { t } = useTranslation()

  const [timeRange, setTimeRange] = useState(t('dashboard.filters.timeFilters.day'));

  const getData = () => {
    if (timeRange === t('dashboard.filters.timeFilters.week')) return weekData;
    if (timeRange === t('dashboard.filters.timeFilters.month')) return monthData;
    return dayData;
  };

  return (
    <>
      <div className='w-full flex flex-col lg:flex-row justify-between items-center gap-5'>
        <h2 className="text-[1.5rem] leading-[30.24px] font-medium text-light-text font-outfit">
          {t('dashboard.charts.leadStatusByPercentage')}
        </h2>
        <div className="flex justify-center items-center space-x-6 mb-4">
        {[t('dashboard.filters.timeFilters.day'), t('dashboard.filters.timeFilters.week'), t('dashboard.filters.timeFilters.month')].map((range) => (
          <button
            key={range}
            onClick={() => setTimeRange(range)}
            className={`cursor-pointer transition-all text-sm font-medium flex items-center space-x-1 ${
              timeRange === range ? 'text-black font-semibold' : 'text-gray-400'
            }`}
          >
            <span className={`rounded-3xl ${timeRange === range ? 'bg-black w-4 h-1' : 'bg-gray-300 w-1.5 h-1.5'}`} />
            <span>{range}</span>
          </button>
        ))}
      </div>
      </div>

      
      <ResponsiveContainer width="100%" height="85%">
        <BarChart data={getData()} barSize={8} barGap={12}>
          <XAxis dataKey={timeRange === t('dashboard.filters.timeFilters.month') ? 'month' : timeRange === t('dashboard.filters.timeFilters.week') ? 'week' : 'day'} axisLine={false} tickLine={false} />
          <YAxis axisLine={false} tickLine={false} />
          <CartesianGrid strokeDasharray="0" stroke="#F2F4F7" vertical={false} />
          <Tooltip />
          <Legend
            iconSize={12}
            itemGap={40}
            wrapperStyle={{ fontSize: '12px', fontFamily: 'Poppins, sans-serif', color: '#374151', display: 'flex', justifyContent: 'center' }}
          />
          <Bar dataKey="pending" fill="#101828" name={t("dashboard.legends.pendingLeads")} radius={[5, 5, 0, 0]} />
          <Bar dataKey="completed" fill="#1560BD" name={t("dashboard.legends.completedLeads")} radius={[5, 5, 0, 0]} />
          <Bar dataKey="rework" fill="#99D18C" name={t("dashboard.legends.reworkLeads")} radius={[5, 5, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </>
  );
};

export default LeadStatusChart;
