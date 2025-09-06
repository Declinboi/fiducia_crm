import React, { useState } from 'react'
import CheckBox from '../checkbox/CheckBox'
import Button from '../button/Button';
import { PiCalendarDots } from 'react-icons/pi';
import addUser from '../../assets/icons/add-user-icon.webp';
import { IoIosArrowDown } from 'react-icons/io';
import * as motion from "motion/react-client";
import { AnimatePresence } from 'motion/react';
import SelectLeadsModalTwo from './SelectLeadsModalTwo';
import stats from '../../assets/icons/stats-inactive-icon.webp';
import LeadStatusModal from './LeadStatusModal';


const GenerateSummaryReportFilter = () => {
    const [checked, setChecked] = useState(false);  
    const [leadStatus, setLeadStatus] = useState(false); 
  return (
    <div className='w-full sm:w-[397px] p-3 lg:h-[670px] bg-white shadow-[0px_4px_8px_0px_rgba(0,0,0,0.04)] rounded-3xl border border-gray-border-seven transition-all absolute z-40 right-0 mt-2 flex flex-col justify-start items-start gap-2'>

        <div className='flex flex-col justify-start items-center w-full gap-3'>
            <div className='border-b border-gray-border-seven pt-2 pb-3 w-full flex justify-between items-center font-outfit'>
                <h2 className='font-normal leading-[17.64px] text-[.875rem] text-light-text'>Lead status</h2>
                <p className=' uppercase text-[.75rem] leading-[16.12px] text-light-text-two'>summary report</p>
            </div>

            <div className='relative w-full'>
                <motion.button
                    className='gap-4 flex justify-between items-center cursor-pointer py-2 w-full h-[54px] rounded-2xl border border-gray-border-seven transition-all bg-background px-5'
                    onClick={() => setLeadStatus(!leadStatus)}
                    whileTap={{ y: 1 }}
                >
                    <div className='flex justify-center items-center gap-2'>
                        <img width={18} height={18} src={stats} alt="Statistics Icon" />
                        <p className='font-normal text-[.75rem] leading-6 text-light-text font-outfit'>Select lead status</p>
                    </div>
                    <IoIosArrowDown size={18} className={`text-light-text transition-all ${leadStatus ? 'rotate-180' : 'rotate-0'}`} />
                </motion.button>
                <AnimatePresence initial={false} className='flex justify-center items-center'>
                    {leadStatus ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0 }}
                            key="box"
                        >
                        <LeadStatusModal />
                        </motion.div>
                    ) : null}
                </AnimatePresence>
            </div>
        </div>



        <div className='flex flex-col justify-start items-center w-full gap-2'>
            <div className='border-b border-gray-border-seven pt-2 pb-3 w-full flex justify-between items-center font-outfit'>
                <h2 className='font-normal leading-[17.64px] text-[.875rem] text-light-text'>Lead date</h2>
            </div>
            <div className='gap-4 flex flex-col justify-center items-start py-2 w-full'>
                <div className='flex justify-start items-center gap-2'>
                    <CheckBox className={`w-4 h-4 flex justify-center items-center rounded-[5px] border-1 transition-all ${checked ? 'bg-primary border-primary' : "bg-white border-gray-border-seven"}`}  checked={checked} setChecked={setChecked} />
                    <p className='text-light-text-two leading-[17.64px] text-[.875rem] font-normal'>Today</p>
                </div>
                <div className='flex justify-start items-center gap-2'>
                    <CheckBox className={`w-4 h-4 flex justify-center items-center rounded-[5px] border-1 transition-all ${checked ? 'bg-primary border-primary' : "bg-white border-gray-border-seven"}`}  checked={checked} setChecked={setChecked} />
                    <p className='text-light-text-two leading-[17.64px] text-[.875rem] font-normal'>This week</p>
                </div>
                <div className='flex justify-start items-center gap-2'>
                    <CheckBox className={`w-4 h-4 flex justify-center items-center rounded-[5px] border-1 transition-all ${checked ? 'bg-primary border-primary' : "bg-white border-gray-border-seven"}`}  checked={checked} setChecked={setChecked} />
                    <p className='text-light-text-two leading-[17.64px] text-[.875rem] font-normal'>Custom range</p>
                </div>
            </div>
        </div>


        <div className='w-full flex flex-col justify-center items-start gap-10'>
            <div className='flex flex-col lg:flex-row justify-start items-center w-full gap-3'>
                <div className='w-full lg:w-[176px] flex flex-col justify-start items-start gap-3'>
                    <p className='text-[.875rem] text-light-text-two leading-[17.64px] font-normal'>From:</p>
                    <div className='w-full border border-gray-border-seven h-[54px] rounded-2xl flex justify-between items-center pl-4 pr-2'>
                        <p className='text-light-text leading-[20.16px] font-normal text-[1rem] font-outfit'>12-11-2024</p>
                        <PiCalendarDots className='text-primary' size={25} />
                    </div>
                </div>
                <div className='w-full lg:w-[176px] flex flex-col justify-start items-start gap-3'>
                    <p className='text-[.875rem] text-light-text-two leading-[17.64px] font-normal'>To:</p>
                    <div className='w-full border border-gray-border-seven h-[54px] rounded-2xl flex justify-between items-center pl-4 pr-2'>
                        <p className='text-light-text leading-[20.16px] font-normal text-[1rem] font-outfit'>12-11-2024</p>
                        <PiCalendarDots className='text-primary' size={25} />
                    </div>
                </div>
            </div>

            
            <div className='flex flex-col justify-start items-center w-full gap-2'>
                <div className='border-b border-gray-border-seven pt-2 pb-3 w-full flex justify-between items-center font-outfit'>
                    <h2 className='font-normal leading-[17.64px] text-[.875rem] text-light-text'>Lead priority</h2>
                </div>
                <div className='gap-4 flex flex-col justify-center items-start py-2 w-full'>
                    <div className='flex justify-start items-center gap-2'>
                        <CheckBox className={`w-4 h-4 flex justify-center items-center rounded-[5px] border-1 transition-all ${checked ? 'bg-primary border-primary' : "bg-white border-gray-border-seven"}`}  checked={checked} setChecked={setChecked} />
                        <p className='text-light-text-two leading-[17.64px] text-[.875rem] font-normal'>High</p>
                    </div>
                    <div className='flex justify-start items-center gap-2'>
                        <CheckBox className={`w-4 h-4 flex justify-center items-center rounded-[5px] border-1 transition-all ${checked ? 'bg-primary border-primary' : "bg-white border-gray-border-seven"}`}  checked={checked} setChecked={setChecked} />
                        <p className='text-light-text-two leading-[17.64px] text-[.875rem] font-normal'>Medium</p>
                    </div>
                    <div className='flex justify-start items-center gap-2'>
                        <CheckBox className={`w-4 h-4 flex justify-center items-center rounded-[5px] border-1 transition-all ${checked ? 'bg-primary border-primary' : "bg-white border-gray-border-seven"}`}  checked={checked} setChecked={setChecked} />
                        <p className='text-light-text-two leading-[17.64px] text-[.875rem] font-normal'>Low</p>
                    </div>
                </div>
            </div>

            <div className='w-full flex justify-between items-center gap-4'>
                <Button className='w-[85px] h-[54px] border border-gray-border-seven text-light-text-two leading-[20.16px] text-[1rem] font-normal rounded-2xl'>Cancel</Button>
                <Button className='bg-primary border border-primary w-[158px] h-[54px] rounded-2xl text-white leading-[20.16px] text-[1rem] font-normal'>Generate report</Button>
            </div>
        </div>
    </div>
  )
}

export default GenerateSummaryReportFilter