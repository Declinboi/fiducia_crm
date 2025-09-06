import { div } from 'motion/react-client';
import React from 'react'
import DatePicker from 'react-datepicker';
import { FaXmark } from 'react-icons/fa6';
import { IoIosArrowDown } from 'react-icons/io';
import { PiCalendarDots } from 'react-icons/pi';

const SingleDatePickerTwo = ({setSelectedDate, selectedDate, setOpen, open, datePickerRef, label, className, labelClassName}) => {
  return (
    <div className={`flex flex-col justify-center items-start gap-3 w-full ${className}`}>
        {label && (
            <label htmlFor={name} className={`${labelClassName}`}>
            {label}
            </label>
        )}
        <div className="relative w-full z-40" ref={datePickerRef}>
            <div
                className="w-full border border-button-border-ash bg-white px-4 py-3 h-[54px] rounded-2xl text-light-text font-outfit text-[.875rem] focus:outline-none flex flex-row-reverse justify-start items-center gap-2 cursor-pointer"
                onClick={() => setOpen(!open)}
            >
                <PiCalendarDots
                className="absolute top-4 right-4 text-primary text-xl cursor-pointer"
                />
                <DatePicker
                selected={selectedDate}  
                dateFormat="dd/MM/yyyy"
                placeholderText={`DD/MM/YYYY`}
                open={open}
                className="w-full focus:outline-none bg-transparent"
                onChange={(update) => {
                    setSelectedDate(update);
                    setOpen(false);
                }}
                // isClearable={true}
                />
            </div>
        </div>
    </div>
  )
}

export default SingleDatePickerTwo


