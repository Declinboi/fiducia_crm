import React from 'react'
import { FaCheck } from 'react-icons/fa6'

const CheckBox = ({ checked, onChange, setChecked, label, className }) => {
  
  return (
    <label className="flex items-center space-x-2 cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={() => setChecked(!checked)}
        className="hidden"
      />
      <div
        className={className}
      >
        {checked && (
          <FaCheck size={16} className='text-white'/>
        )}
      </div>
      {label && <span className="text-gray-700">{label}</span>}
    </label>
  )
}

export default CheckBox