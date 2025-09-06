import React, { useState } from 'react'
import CheckBox from '../checkbox/CheckBox'
import Button from '../button/Button';
import { PiCalendarDots } from 'react-icons/pi';

const TotalLeadsFilterModal = () => {
    const [checked, setChecked] = useState(false);   
  return (
    <div className='w-full sm:w-[397px] p-3 lg:h-[672px] bg-white shadow-[0px_4px_8px_0px_rgba(0,0,0,0.04)] rounded-3xl border border-button-border-ash transition-all absolute z-40 right-0 mt-2 flex flex-col justify-start items-start gap-2'>

        <div className='flex flex-col justify-start items-center w-full gap-2'>
            <div className='border-b border-button-border-ash pt-2 pb-3 w-full flex justify-between items-center font-outfit'>
                <h2 className='font-normal leading-[17.64px] text-[.875rem] text-light-text'>Leading status</h2>
                <p className=' uppercase text-[.75rem] leading-[16.12px] text-light-text-two'>filter</p>
            </div>
            <div className='gap-4 flex flex-col justify-center items-start py-2 w-full'>
                <div className='flex justify-start items-center gap-2'>
                    <CheckBox className={`w-4 h-4 flex justify-center items-center rounded-[5px] border-2 transition-all ${checked ? 'bg-primary border-primary' : "bg-white border-button-border-ash"}`}  checked={checked} setChecked={setChecked} />
                    <p className='text-light-text-two leading-[17.64px] text-[.875rem] font-normal'>Pending</p>
                </div>
                <div className='flex justify-start items-center gap-2'>
                    <CheckBox className={`w-4 h-4 flex justify-center items-center rounded-[5px] border-2 transition-all ${checked ? 'bg-primary border-primary' : "bg-white border-button-border-ash"}`}  checked={checked} setChecked={setChecked} />
                    <p className='text-light-text-two leading-[17.64px] text-[.875rem] font-normal'>Completed</p>
                </div>
                <div className='flex justify-start items-center gap-2'>
                    <CheckBox className={`w-4 h-4 flex justify-center items-center rounded-[5px] border-2 transition-all ${checked ? 'bg-primary border-primary' : "bg-white border-button-border-ash"}`}  checked={checked} setChecked={setChecked} />
                    <p className='text-light-text-two leading-[17.64px] text-[.875rem] font-normal'>Rework</p>
                </div>
            </div>
        </div>



        <div className='flex flex-col justify-start items-center w-full gap-2'>
            <div className='border-b border-button-border-ash pt-2 pb-3 w-full flex justify-between items-center font-outfit'>
                <h2 className='font-normal leading-[17.64px] text-[.875rem] text-light-text'>Priority</h2>
            </div>
            <div className='gap-4 flex flex-col justify-center items-start py-2 w-full'>
                <div className='flex justify-start items-center gap-2'>
                    <CheckBox className={`w-4 h-4 flex justify-center items-center rounded-[5px] border-2 transition-all ${checked ? 'bg-primary border-primary' : "bg-white border-button-border-ash"}`}  checked={checked} setChecked={setChecked} />
                    <p className='text-light-text-two leading-[17.64px] text-[.875rem] font-normal'>High</p>
                </div>
                <div className='flex justify-start items-center gap-2'>
                    <CheckBox className={`w-4 h-4 flex justify-center items-center rounded-[5px] border-2 transition-all ${checked ? 'bg-primary border-primary' : "bg-white border-button-border-ash"}`}  checked={checked} setChecked={setChecked} />
                    <p className='text-light-text-two leading-[17.64px] text-[.875rem] font-normal'>Medium</p>
                </div>
                <div className='flex justify-start items-center gap-2'>
                    <CheckBox className={`w-4 h-4 flex justify-center items-center rounded-[5px] border-2 transition-all ${checked ? 'bg-primary border-primary' : "bg-white border-button-border-ash"}`}  checked={checked} setChecked={setChecked} />
                    <p className='text-light-text-two leading-[17.64px] text-[.875rem] font-normal'>Low</p>
                </div>
            </div>
        </div>



        <div className='flex flex-col justify-start items-center w-full gap-2'>
            <div className='border-b border-button-border-ash pt-2 pb-3 w-full flex justify-between items-center font-outfit'>
                <h2 className='font-normal leading-[17.64px] text-[.875rem] text-light-text'>Follow up</h2>
            </div>
            <div className='gap-4 flex flex-col justify-center items-start py-2 w-full'>
                <div className='flex justify-start items-center gap-2'>
                    <CheckBox className={`w-4 h-4 flex justify-center items-center rounded-[5px] border-2 transition-all ${checked ? 'bg-primary border-primary' : "bg-white border-button-border-ash"}`}  checked={checked} setChecked={setChecked} />
                    <p className='text-light-text-two leading-[17.64px] text-[.875rem] font-normal'>Today</p>
                </div>
                <div className='flex justify-start items-center gap-2'>
                    <CheckBox className={`w-4 h-4 flex justify-center items-center rounded-[5px] border-2 transition-all ${checked ? 'bg-primary border-primary' : "bg-white border-button-border-ash"}`}  checked={checked} setChecked={setChecked} />
                    <p className='text-light-text-two leading-[17.64px] text-[.875rem] font-normal'>This week</p>
                </div>
                <div className='flex justify-start items-center gap-2'>
                    <CheckBox className={`w-4 h-4 flex justify-center items-center rounded-[5px] border-2 transition-all ${checked ? 'bg-primary border-primary' : "bg-white border-button-border-ash"}`}  checked={checked} setChecked={setChecked} />
                    <p className='text-light-text-two leading-[17.64px] text-[.875rem] font-normal'>Custom range</p>
                </div>
            </div>
        </div>


        <div className='w-full flex flex-col justify-center items-start gap-10'>
            <div className='flex flex-col lg:flex-row justify-start items-center w-full gap-3'>
                <div className='w-full lg:w-[176px] flex flex-col justify-start items-start gap-3'>
                    <p className='text-[.875rem] text-light-text-two leading-[17.64px] font-normal'>From:</p>
                    <div className='w-full border border-button-border-ash h-[54px] rounded-2xl flex justify-between items-center pl-4 pr-2'>
                        <p className='text-light-text leading-[20.16px] font-normal text-[1rem] font-outfit'>12-11-2024</p>
                        <PiCalendarDots className='text-primary' size={25} />
                    </div>
                </div>
                <div className='w-full lg:w-[176px] flex flex-col justify-start items-start gap-3'>
                    <p className='text-[.875rem] text-light-text-two leading-[17.64px] font-normal'>To:</p>
                    <div className='w-full border border-button-border-ash h-[54px] rounded-2xl flex justify-between items-center pl-4 pr-2'>
                        <p className='text-light-text leading-[20.16px] font-normal text-[1rem] font-outfit'>12-11-2024</p>
                        <PiCalendarDots className='text-primary' size={25} />
                    </div>
                </div>
            </div>

            <div className='w-full flex justify-between items-center gap-4'>
                <Button className='w-[85px] h-[54px] border border-button-border-ash text-light-text-two leading-[20.16px] text-[1rem] font-normal rounded-2xl'>Reset</Button>
                <Button className='bg-primary border border-primary w-[158px] h-[54px] rounded-2xl text-white leading-[20.16px] text-[1rem] font-normal'>Apply</Button>
            </div>
        </div>
    </div>
  )
}

export default TotalLeadsFilterModal