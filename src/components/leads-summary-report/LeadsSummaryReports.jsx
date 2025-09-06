import React, { useState } from 'react'
import Card from '../card/Card'
import SearchField from '../search-field/SearchField';
import SelectField from '../select-field/SelectField';
import ExportModal from '../modals/ExportModal';
import { AnimatePresence } from 'motion/react';
import * as motion from "motion/react-client";
import download from '../../assets/icons/download-icon.webp';
import { IoIosArrowDown } from 'react-icons/io';
import GenerateOnboardingReportFilter from '../modals/GenerateOnboardingReportFilter';
import { leadSummary } from '../../constants/leadSummaryReport';
import SummaryReportTable from '../table/SummaryReportTable';
import GenerateSummaryReportFilter from '../modals/GenerateSummaryReportFilter';
import LeadStatusOverall from '../charts/LeadStatusOverall';
import LeadStatusBreakdownChart from '../charts/LeadStatusBreakdownChart';
import LeadsByStatus from '../charts/LeadsByStatus';

const LeadsSummaryReports = ({summaryReports, setSummaryReports}) => {
    const [search, setSearch] = useState("");
    const [isExportLeads, setIsExportLeads] = useState(false);
    const [filter, setFilter] = useState(false);

  return (
    <div className='flex flex-col gap-10 w-full'>

      {/* Analysis */}

        <div className='w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 justify-items-center place-items-center'>
          {
            leadSummary.map((card) => (
              <Card key={card.id} className={`w-full bg-white rounded-3xl h-[150px] lg:h-[180px] p-4 lg:p-6 flex flex-col justify-between items-start ${card.id === 1 && 'shadow-[0px_4px_8px_0px_rgba(0,0,0,0.03)]'}`}>
                <div className='w-full flex justify-between items-center gap-5'>
                  <p className='text-light-text leading-[17.64px] font-medium font-outfit text-[.875rem]'>{card.name}</p>
                  <span className={`w-8 h-8 rounded-xl p-1 flex justify-center items-center bg-gray-two border border-background`}>{card.icon}</span>
                </div>

                <div className='flex flex-col justify-center items-start gap-2'>
                  <h1 className='text-light-text leading-[30.24px] font-jakarta font-bold text-2xl'>{card.numbers}</h1>
                  <div className='gap-2 flex justify-center items-center'>
                    <div className={`w-[69px] h-7 ${card.id === 1 || card.id === 2 ? ('bg-green-two border text-green-three border-green-border') : card.id === 3 ? ('bg-green-two border text-green-three border-green-border') : 'bg-gray-two border border-gray-border'} rounded-[10px] py-1 px-1.5 text-[.625rem] leading-[12.6px] font-semibold flex justify-center items-center gap-2`}>
                      {card.arrow}
                      {card.percentage}
                    </div>
                    <p className='text-[.875rem] font-normal font-outfit leading-[17.64px] text-gray'>{card.comment}</p>
                  </div>
                </div>
              </Card>
            ))
          }
        </div>
          
        <Card className='bg-white shadow-md rounded-[21.6px] w-full xl:h-[869px] flex flex-col justify-start items-start gap-4 py-6 px-4'>
            <div className='w-full flex flex-col justify-start items-start gap-[17px]'>
                <div className='flex flex-col justify-between items-end gap-4 px-1 w-full'>
                    <div className='w-full'>
                    <SearchField
                        // label="Username"
                        type="text"
                        name="search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Quick search"
                        // error={errors}
                        required
                    />
                    </div>
                    <div className='flex flex-col sm:flex-row justify-center items-center gap-4'>

                        <div className='relative w-full sm:w-auto'>
                            <motion.button
                                className='w-[80%] sm:w-[275px] px-3 cursor-pointer rounded-2xl h-[54px] border border-button-border-ash bg-background gap-3 text-[1rem] leading-[20.16px] font-normal flex justify-center items-center'
                                onClick={() => {
                                    setIsExportLeads(false)
                                    setFilter(!filter)
                                }}
                                whileTap={{ y: 1 }}
                            >
                                Generate summary report
                                <IoIosArrowDown className={`text-primary text-[1.25rem] duration-200 ${filter ? 'rotate-180' : 'rotate-0'}`}/>
                            </motion.button>

                            <AnimatePresence initial={false}>
                                {filter ? (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0 }}
                                        key="box"
                                    >
                                        <GenerateSummaryReportFilter/>
                                    </motion.div>
                                ) : null}
                            </AnimatePresence>
                        </div>

                        <div className='relative w-full sm:w-auto'>
                            <motion.button
                                className='w-[80%] sm:w-[230px] cursor-pointer rounded-2xl h-[54px] border border-button-border-ash bg-background gap-3 text-[1rem] leading-[20.16px] font-normal flex justify-center items-center'
                                onClick={() => {
                                    setFilter(false)
                                    setIsExportLeads(!isExportLeads)
                                }}
                                whileTap={{ y: 1 }}
                            >
                                <img width={18} height={18} src={download} alt="Download Icon" />
                                Export Leads Data
                            </motion.button>

                            <AnimatePresence initial={false}>
                                {isExportLeads ? (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0 }}
                                        key="box"
                                    >
                                        <ExportModal/>
                                    </motion.div>
                                ) : null}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
                <div className='xl:h-[639px] w-full border border-gray-border-six rounded-[21.6px] p-4 flex flex-col gap-6'>
                    <div className='flex justify-start items-center w-full gap-3 py-2 pr-1 pl-3'>
                        <h1 className='leading-[24px] text-[1.5rem] font-medium text-light-text'>Reports table</h1>
                        <div className='flex justify-center items-center gap-2'>
                            <div className='bg-light-text-two w-1 h-1 rounded-3xl'></div>
                            <p className='text-light-text-two leading-[21px] font-outfit text-[.875rem] font-normal'>Delve into your reports effectively</p>
                        </div>
                    </div>
                    <div className='flex flex-col justify-end items-end gap-4 w-full'>
                        <SummaryReportTable summaryReports={summaryReports} setSummaryReports={setSummaryReports} />
                    </div>
                </div>
            </div>
        </Card>

        {/* Charts */}


        <div className='flex flex-col lg:flex-row justify-baseline items-center gap-6 w-full'>
          
            <Card className={'w-full lg:w-[50%] shadow-[0px_4px_8px_0px_rgba(0,0,0,0.04)] bg-white h-[575px] rounded-3xl p-3 lg:p-6 flex flex-col justify-start items-start gap-5'}>
                <h2 className="text-[1.5rem] font-medium mb-4 text-light-text">Leads by Status</h2>
                <LeadsByStatus/>
            </Card>

            <Card className={'bg-white px-4 lg:px-6 pt-4 pb-6 lg:py-5 w-full lg:w-[50%] rounded-3xl flex flex-col justify-start items-start gap-8 lg:h-[575px]'}>
                <div className='w-full flex flex-col md:flex-row justify-between items-start lg:items-center gap-4'>
                    <h1 className='text-light-text leading-[25.2px] font-medium text-xl font-outfit'>Lead by priority</h1>
                {/* <ArrowTopButton route={`/`} /> */}
                </div>

                <LeadStatusOverall/>
            </Card>
        </div>
    </div>
  )
}

export default LeadsSummaryReports