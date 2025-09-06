import React from 'react'
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io'
import { useLocation } from 'react-router-dom'

const PaginationTwo = () => {
  const path = useLocation()

  return (
    <div className='w-full flex flex-col lg:flex-row justify-between items-center gap-4 my-4'>
      {
        path.pathname.includes('/dashboard/validate-upload') ? (
          <p></p>
        ) : (
          <p className='font-normal text-[.75rem] leading-[18px] text-table-data'>Showing 1-5 of 100 entries</p>
        )
      }
      <div className='flex justify-between items-center gap-2 text-[.75rem] font-medium px-4 py-1'>
        <button className='duration-200 hover:underline cursor-pointer'>Previous</button>
        <IoIosArrowBack className='text-light-text text-[1.25rem]'/>
        <div className='flex justify-center items-center gap-2'>
          <div className='w-[23px] font-medium text-[.75rem] leading-[15.9px] text-black h-[32px] p-2 gap-2.5 flex justify-center items-center rounded-3xl bg-table-pagination/[15%]'>1</div>
          <div className='w-[23px] font-medium text-[.75rem] leading-[15.9px] text-black h-[32px] p-2 gap-2.5 flex justify-center items-center rounded-3xl bg-table-pagination/[15%]'>2</div>
          <div className='w-[23px] font-medium text-[.75rem] leading-[15.9px] text-black h-[32px] p-2 gap-2.5 flex justify-center items-center rounded-3xl bg-table-pagination/[15%]'>3</div>
          <div className='w-[23px] font-medium text-[.75rem] leading-[15.9px] text-black h-[32px] p-2 gap-2.5 flex justify-center items-center rounded-3xl bg-table-pagination/[15%]'>...</div>
        </div>
        <IoIosArrowForward className='text-light-text text-[1.25rem]'/>
        <button className='duration-200 hover:underline cursor-pointer'>Next</button>
      </div>
    </div>
  )
}

export default PaginationTwo