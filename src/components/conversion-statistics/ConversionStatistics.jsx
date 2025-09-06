import React, { useState } from 'react'
import Card from '../card/Card'
import { AnimatePresence } from 'motion/react';
import * as motion from "motion/react-client";
import ConversionTable from '../table/ConversionStatisticsTable';
import filterIcon from '../../assets/icons/filter-icon.webp';
import FilterSummaryReport from '../modals/FilterSummaryReport';
import WonLostLeads from '../charts/WonLostLeads';
import LeadConversionRateOverTime from '../charts/LeadConversionRateOverTime';
import ConversionStatisticsTable from '../table/ConversionStatisticsTable';

const ConversionStatistics = ({}) => {
    const [filter, setFilter] = useState(false);

  return (
    <div className='flex flex-col gap-10 w-full'>

        {/* Analysis */}

        <Card className='bg-white shadow-md rounded-[21.6px] w-full xl:h-[450px] flex flex-col justify-start items-start gap-4 pt-6.5 px-4 overflow-hidden'>
            <div className="w-full h-full overflow-x-auto overflow-y-auto">
                <ConversionStatisticsTable />
            </div>
        </Card>


        <div className='flex flex-col justify-end items-end gap-4'>

            {/* Filter */}

            <div className='relative z-[70] w-[239px]'>
                <motion.button
                    className='border border-button-border-ash bg-gray-three w-[239px] h-[48px] rounded-2xl px-4 py-3 flex justify-start items-center gap-2 font-outfit leading-6 font-normal text-[.875rem] text-light-text cursor-pointer'
                    onClick={() => setFilter(!filter)}
                    whileTap={{ y: 1 }}
                >
        
                    <img width={22} height={22} src={filterIcon} alt="Filter Icon" />
                    <p>Filters</p>
                </motion.button>
                <AnimatePresence initial={false}>
                    {filter ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0 }}
                            key="box"
                        >
                            <FilterSummaryReport/>
                        </motion.div>
                    ) : null}
                </AnimatePresence>
            </div>

            
            {/* Charts */}


            <div className='flex flex-col lg:flex-row justify-baseline items-center gap-6 w-full relative z-40'>
            
                <Card className={'w-full lg:w-[50%] shadow-[0px_4px_8px_0px_rgba(0,0,0,0.04)] bg-white h-[575px] rounded-3xl p-3 lg:p-6 flex flex-col justify-start items-start gap-5'}>
                    <h2 className="text-[1.5rem] font-medium mb-4 text-light-text">Won vs. Lost Leads</h2>
                    <WonLostLeads/>
                </Card>

                <Card className={'bg-white px-4 lg:px-6 pt-4 pb-6 lg:py-5 w-full lg:w-[50%] rounded-3xl flex flex-col justify-start items-start gap-8 lg:h-[575px]'}>
                    <div className='w-full flex flex-col md:flex-row justify-between items-start lg:items-center gap-4'>
                        <h1 className='text-light-text leading-[25.2px] font-medium text-xl font-outfit'>Lead Conversion Rate Over Time</h1>
                    {/* <ArrowTopButton route={`/`} /> */}
                    </div>

                    <LeadConversionRateOverTime/>
                </Card>
            </div>
        </div>
    </div>
  )
}

export default ConversionStatistics