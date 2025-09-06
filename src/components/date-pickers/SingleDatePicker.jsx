
import { div } from 'motion/react-client';
import React from 'react'
import DatePicker from 'react-datepicker';
import { FaXmark } from 'react-icons/fa6';
import { IoIosArrowDown } from 'react-icons/io';
import { PiCalendarDots } from 'react-icons/pi';

const SingleDatePicker = ({setSelectedDate, selectedDate, setOpen, open, datePickerRef, label, className, labelClassName}) => {
  return (
    <div className={`flex flex-col justify-center items-start gap-3 w-full ${className}`}>
        {label && (
            <label htmlFor={name} className={`${labelClassName}`}>
            {label}<span className="text-red-text">*</span>
            </label>
        )}
        <div className="relative w-full z-40" ref={datePickerRef}>
            <div
                className="w-full border border-button-border-ash bg-white px-4 py-3 h-[54px] rounded-2xl text-light-text font-outfit text-[.875rem] focus:outline-none flex flex-row justify-start items-center gap-2 cursor-pointer"
                onClick={() => setOpen(!open)}
            >
                <div className='flex justify-center items-center gap-2'>
                    <PiCalendarDots
                        className=" text-primary text-xl cursor-pointer"
                    />
                    <DatePicker
                        selected={selectedDate}  
                        dateFormat="dd/MM/yyyy"
                        placeholderText={`DD/MM/YYYY`}
                        open={open}
                        className="w-full focus:outline-none pr-22 bg-transparent"
                        onChange={(update) => {
                            setSelectedDate(update);
                            setOpen(false);
                        }}
                        // isClearable={true}
                    />
                </div>
                
                {/* {open && datePickerRef && ( */}
                <button
                    className={`absolute right-5 top-1/2 transform -translate-y-1/2 w-8 h-8 duration-200 rounded-3xl flex items-center justify-center cursor-pointer font-bold text-light-text ${open && datePickerRef ? 'rotate-180' : 'rotate-0'}`}
                    onClick={() => setOpen(!open)}
                >
                    <IoIosArrowDown size={20}/>
                </button>
                {/* )} */}
            </div>
        </div>

    </div>
  )
}

export default SingleDatePicker


