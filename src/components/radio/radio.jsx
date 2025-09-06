import React from 'react'

function Radio({ name, id, checked, className, onChange }) {
  return (
    <input 
        type='radio'
        name={name}
        id={id}
        checked={checked}
        onChange={onChange}
        className={`size-6 border-gray-twenty-four border-[1.5px] rounded-3xl checked:bg-primary checked:ring-[1.5px] checked:ring-primary checked:border-[3px] checked:border-blue-six appearance-none ${className}`}
    />
  )
}

export default Radio