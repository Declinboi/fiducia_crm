import React from 'react'

const ChangeStatusList = () => {
  return (
    <div className='w-[211px] p-4 lg:h-[262px] bg-white shadow-[0px_4px_8px_0px_rgba(0,0,0,0.04)] rounded-3xl border border-button-border-ash transition-all absolute right-[120%] top-[-5%] z-40 mt-2 flex flex-col justify-start items-start gap-2'>
        <div className='hover:bg-blue-five border border-modal-border w-full rounded-xl h-[50px] py-4 px-5 flex justify-start items-start gap-3 cursor-pointer'>
            <p className='font-outfit font-normal text-[.875rem] leading-[17.64px] text-light-text'>Pending</p>
        </div>
        <div className='hover:bg-blue-five border border-modal-border w-full rounded-xl h-[50px] py-4 px-5 flex justify-start items-start gap-3 cursor-pointer'>
            <p className='font-outfit font-normal text-[.875rem] leading-[17.64px] text-light-text'>In progress</p>
        </div>
        <div className='hover:bg-blue-five border border-modal-border w-full rounded-xl h-[50px] py-4 px-5 flex justify-start items-start gap-3 cursor-pointer'>
            <p className='font-outfit font-normal text-[.875rem] leading-[17.64px] text-light-text'>Completed</p>
        </div>
        <div className='hover:bg-blue-five border border-modal-border w-full rounded-xl h-[50px] py-4 px-5 flex justify-start items-start gap-3 cursor-pointer'>
            <p className='font-outfit font-normal text-[.875rem] leading-[17.64px] text-light-text'>On hold</p>
        </div>
    </div>
  )
}

export default ChangeStatusList