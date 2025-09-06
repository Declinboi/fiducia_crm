import React from 'react'
import { IoIosArrowDown } from "react-icons/io";


const SelectField = ({label, labelClassName, required, className, name, inputClassName, text}) => {
  return (
    <div className={`flex flex-col justify-center items-start gap-3 w-full ${className}`}>
      {label && (
        <label htmlFor={name} className={`${labelClassName}`}>
          {label}{required && <span className="text-red-text">*</span>}
        </label>
      )}
        <div className={inputClassName}>
            <p className='text-[.875rem] font-normal font-outfit text-light-text-two'>{text}</p>
            <IoIosArrowDown/>
        </div>
    </div>
  )
}

export default SelectField