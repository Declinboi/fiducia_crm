import React from 'react'
import { IoIosArrowDown } from "react-icons/io";
import { LuUserRound } from 'react-icons/lu';


const SelectFieldTwo = ({label, labelClassName, className, name, inputClassName, text}) => {
  return (
    <div className={`flex flex-col justify-center items-start gap-3 w-full ${className}`}>
      {label && (
        <label htmlFor={name} className={`${labelClassName}`}>
          {label}<span className='text-red-text text-[.875rem]'>*</span>
        </label>
      )}
        <div className={inputClassName}>
            <div className='flex justify-center items-center gap-2'>
                <LuUserRound className='text-[1.5rem]'/>
                <p className='text-[.75rem] font-normal font-outfit'>{text}</p>
            </div>
            <IoIosArrowDown/>
        </div>
    </div>
  )
}

export default SelectFieldTwo