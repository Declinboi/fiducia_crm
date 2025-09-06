import React, { useEffect, useRef, useState } from 'react'
import CheckBox from '../checkbox/CheckBox'
import Button from '../button/Button';
import { PiCalendarDots } from 'react-icons/pi';
import addUser from '../../assets/icons/add-user-icon.webp';
import { IoIosArrowDown } from 'react-icons/io';
import * as motion from "motion/react-client";
import { AnimatePresence } from 'motion/react';
import SelectLeadsModalTwo from './SelectLeadsModalTwo';
import SingleDatePicker from '../date-pickers/SingleDatePicker';
import SingleDatePickerTwo from '../date-pickers/SingleDatePickerTwo';

const FilterManageLeads = ({onApply, checkedStatus, setCheckedStatusStatus, fromDate, setFromDate, toDate, setToDate}) => {
    

    const [selectLeadsModal, setSelectLeadsModal] = useState(false); 


    // const [animate, setAnimate] = useState(false);
    const [open, setOpen] = useState(false);
    const datePickerRefOne = useRef(null); 
    const datePickerRefTwo = useRef(null); 

  const [filterContent, setFilterContent] = useState(checkedStatus);


      const handleCheckChange = (key) => {
          setFilterContent(prev => ({
              ...prev,
              [key]: !prev[key],
          }));
      };

    useEffect(() => {
        function handleClickOutside(event) {
            if (datePickerRefOne.current && !datePickerRefOne.current.contains(event.target)) {
                setOpen(prev => ({ ...prev, fromDate: false }));
            }

            if (datePickerRefTwo.current && !datePickerRefTwo.current.contains(event.target)) {
                setOpen(prev => ({ ...prev, toDate: false }));
            }
        }

        if (open.fromDate || open.toDate) {
            document.addEventListener("mousedown", handleClickOutside);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [open]);


      const handleReset = () => {
          setCheckedStatusStatus({
              pending: false,
              completed: false,
              rework: false,
              high: false,
              medium: false,
              low: false,
              today: false,
              thisWeek: false,
              customRange: false,
          });
          setFromDate(new Date());
          setToDate(new Date());
      };


  return ( 
    <div className={`w-full sm:w-[397px] p-3 ${ checkedStatus.customRange === true ? 'lg:h-[791px]' : ''} bg-white shadow-[0px_4px_8px_0px_rgba(0,0,0,0.04)] rounded-3xl border border-button-border-ash duration-200 transition-all absolute z-40 right-0 mt-2 flex flex-col justify-start items-start gap-2`}>

        <div className='flex flex-col justify-start items-center w-full gap-2'>
            <div className='border-b border-button-border-ash pt-2 pb-3 w-full flex justify-between items-center font-outfit'>
                <h2 className='font-normal leading-[17.64px] text-[.875rem] text-light-text'>Leading status</h2>
                <p className=' uppercase text-[.75rem] leading-[16.12px] text-light-text-two'>filter</p>
            </div>
            <div className='gap-4 flex flex-col justify-center items-start py-2 w-full'>
                <div className='flex justify-start items-center gap-2'>
                    <CheckBox 
                        className={`w-4 h-4 flex justify-center items-center rounded-[5px] border-2 transition-all ${filterContent.pending ? 'bg-primary border-primary' : "bg-white border-button-border-ash"}`} 
                        checked={filterContent.pending}
                        onChange={() => handleCheckChange("pending")} 
                        setChecked={() => handleCheckChange("pending")} 
                    />
                    <p className='text-light-text-two leading-[17.64px] text-[.875rem] font-normal'>Pending</p>
                </div>
                <div className='flex justify-start items-center gap-2'>
                    <CheckBox 
                        className={`w-4 h-4 flex justify-center items-center rounded-[5px] border-2 transition-all ${filterContent.completed ? 'bg-primary border-primary' : "bg-white border-button-border-ash"}`}  
                        checked={filterContent.completed}
                        onChange={() => handleCheckChange("completed")} 
                        setChecked={() => handleCheckChange("completed")} 
                    />
                    <p className='text-light-text-two leading-[17.64px] text-[.875rem] font-normal'>Completed</p>
                </div>
                <div className='flex justify-start items-center gap-2'>
                    <CheckBox 
                        className={`w-4 h-4 flex justify-center items-center rounded-[5px] border-2 transition-all ${filterContent.rework ? 'bg-primary border-primary' : "bg-white border-button-border-ash"}`}  
                        checked={filterContent.rework}
                        onChange={() => handleCheckChange("rework")} 
                        setChecked={() => handleCheckChange("rework")}
                    />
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
                    <CheckBox 
                        className={`w-4 h-4 flex justify-center items-center rounded-[5px] border-2 transition-all ${filterContent.high ? 'bg-primary border-primary' : "bg-white border-button-border-ash"}`}   
                        checked={filterContent.high}
                        onChange={() => handleCheckChange("high")} 
                        setChecked={() => handleCheckChange("high")}
                    />
                    <p className='text-light-text-two leading-[17.64px] text-[.875rem] font-normal'>High</p>
                </div>
                <div className='flex justify-start items-center gap-2'>
                    <CheckBox 
                        className={`w-4 h-4 flex justify-center items-center rounded-[5px] border-2 transition-all ${filterContent.medium ? 'bg-primary border-primary' : "bg-white border-button-border-ash"}`}   
                        checked={filterContent.medium}
                        onChange={() => handleCheckChange("medium")} 
                        setChecked={() => handleCheckChange("medium")}
                    />
                    <p className='text-light-text-two leading-[17.64px] text-[.875rem] font-normal'>Medium</p>
                </div>
                <div className='flex justify-start items-center gap-2'>
                    <CheckBox 
                        className={`w-4 h-4 flex justify-center items-center rounded-[5px] border-2 transition-all ${filterContent.low ? 'bg-primary border-primary' : "bg-white border-button-border-ash"}`}   
                        checked={filterContent.low}
                        onChange={() => handleCheckChange("low")} 
                        setChecked={() => handleCheckChange("low")}
                    />
                    <p className='text-light-text-two leading-[17.64px] text-[.875rem] font-normal'>Low</p>
                </div>
            </div>
        </div>


        <div className='flex flex-col justify-start items-center w-full gap-4'>
            <div className='border-b border-button-border-ash pt-2 pb-3 w-full flex justify-between items-center font-outfit'>
                <h2 className='font-normal leading-[17.64px] text-[.875rem] text-light-text'>Assigned user</h2>
            </div>

            <div className='relative w-full'>
                <motion.button
                    className='gap-4 flex justify-between items-center cursor-pointer py-2 w-full h-[54px] rounded-2xl border border-button-border-ash transition-all bg-background px-5'
                    onClick={() => setSelectLeadsModal(!selectLeadsModal)}
                    whileTap={{ y: 1 }}
                >
                    <div className='flex justify-center items-center gap-2'>
                        <img width={18} height={18} src={addUser} alt="Add User Icon" />
                        <p className='font-normal text-[.75rem] leading-6 text-light-text font-outfit'>Select user</p>
                    </div>
                    <IoIosArrowDown size={18} className={`text-light-text transition-all ${selectLeadsModal ? 'rotate-180' : 'rotate-0'}`} />
                </motion.button>
                <AnimatePresence initial={false}>
                    {selectLeadsModal ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0 }}
                            key="box"
                        >
                        <SelectLeadsModalTwo />
                        </motion.div>
                    ) : null}
                </AnimatePresence>
            </div>
        </div>



        <div className='flex flex-col justify-start items-center w-full gap-2'>
            <div className='border-b border-button-border-ash pt-2 pb-3 w-full flex justify-between items-center font-outfit'>
                <h2 className='font-normal leading-[17.64px] text-[.875rem] text-light-text'>Date</h2>
            </div>
            <div className='gap-4 flex flex-col justify-center items-start py-2 w-full'>
                <div className='flex justify-start items-center gap-2'>
                    <CheckBox 
                        className={`w-4 h-4 flex justify-center items-center rounded-[5px] border-2 transition-all ${filterContent.today ? 'bg-primary border-primary' : "bg-white border-button-border-ash"}`}  
                        checked={filterContent.today}
                        onChange={() => handleCheckChange("today")} 
                        setChecked={() => handleCheckChange("today")}
                    />
                    <p className='text-light-text-two leading-[17.64px] text-[.875rem] font-normal'>Today</p>
                </div>
                <div className='flex justify-start items-center gap-2'>
                    <CheckBox 
                        className={`w-4 h-4 flex justify-center items-center rounded-[5px] border-2 transition-all ${filterContent.thisWeek ? 'bg-primary border-primary' : "bg-white border-button-border-ash"}`}  
                        checked={filterContent.thisWeek}
                        onChange={() => handleCheckChange("thisWeek")} 
                        setChecked={() => handleCheckChange("thisWeek")}
                    />
                    <p className='text-light-text-two leading-[17.64px] text-[.875rem] font-normal'>This week</p>
                </div>
                <div className='flex justify-start items-center gap-2'>
                    <CheckBox 
                        className={`w-4 h-4 flex justify-center items-center rounded-[5px] border-2 transition-all ${filterContent.customRange ? 'bg-primary border-primary' : "bg-white border-button-border-ash"}`}  
                        checked={filterContent.customRange}
                        onChange={() => handleCheckChange("customRange")} 
                        setChecked={() => handleCheckChange("customRange")}
                    />
                    <p className='text-light-text-two leading-[17.64px] text-[.875rem] font-normal'>Custom range</p>
                </div>
            </div>
        </div>


        <div className='w-full flex flex-col justify-center items-start gap-10'>
            {
                filterContent.customRange === true && (
                    <AnimatePresence initial={false}>
                        {filterContent.customRange === true ? (
                            <motion.div
                                initial={{ opacity: 0}}
                                animate={{ opacity: 1}}
                                exit={{ opacity: 0}}
                                key="box"
                                className='flex flex-col lg:flex-row justify-start items-center w-full gap-3'
                            >   
                                <div className='w-full lg:w-[176px] flex flex-col justify-start items-start gap-3'>
                                    
                                    <SingleDatePickerTwo
                                        label="From:"
                                        selectedDate={fromDate} 
                                        setSelectedDate={setFromDate} 
                                        setOpen={setOpen} 
                                        open={open} 
                                        datePickerRef={datePickerRefOne} 
                                        labelClassName='text-[.875rem] text-light-text-two leading-[17.64px] font-normal'
                                        inputClassName='w-full border border-button-border-ash h-[54px] rounded-2xl flex justify-between items-center pl-4 pr-2'
                                    />
                                </div>
                                <div className='w-full lg:w-[176px] flex flex-col justify-start items-start gap-3'>
                                    <SingleDatePickerTwo
                                        label="To:"
                                        selectedDate={toDate} 
                                        setSelectedDate={setToDate} 
                                        setOpen={setOpen} 
                                        open={open} 
                                        datePickerRef={datePickerRefTwo} 
                                        labelClassName='text-[.875rem] text-light-text-two leading-[17.64px] font-normal'
                                        inputClassName='w-full border border-button-border-ash h-[54px] rounded-2xl flex justify-between items-center pl-4 pr-2'
                                    />
                                </div>
                            </motion.div>
                        ) : null}
                    </AnimatePresence>
                )
            }

            <div className='w-full flex justify-between items-center gap-4'>
                <Button 
                    className='w-[85px] h-[54px] border border-button-border-ash text-light-text-two leading-[20.16px] text-[1rem] font-normal rounded-2xl cursor-pointer'
                    onClick={handleReset}
                >
                    Reset
                </Button>
                <Button onClick={() => onApply(filterContent)} className='bg-primary border border-primary w-[158px] h-[54px] rounded-2xl text-white leading-[20.16px] text-[1rem] font-normal cursor-pointer'>Apply</Button>
            </div>
        </div>
    </div>
  )
}

export default FilterManageLeads