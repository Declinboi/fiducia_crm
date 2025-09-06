import React from 'react'
import { useLocation } from 'react-router-dom'

const Pagination = () => {
  const path = useLocation()

  return (
    <div className='w-full flex flex-col lg:flex-row justify-between items-center gap-4 my-4'>
      {
        ['/dashboard/validate-upload', '/manage-leads'].includes(path.pathname) ? (
          <p></p>
        ) : (
          <p className='font-normal text-[.75rem] leading-[18px] text-table-data'>Showing 1-5 of 100 entries</p>
        )
      }
      <div className='flex justify-between items-center gap-2 text-[.75rem] font-medium px-4 py-1'>
        <button className='text-table-highlights duration-200 hover:underline cursor-pointer'>Previous</button>
        <div className='flex justify-center items-center gap-2'>
          <div className='w-[23px] font-medium text-[.75rem] leading-[15.9px] text-black h-[32px] p-2 gap-2.5 flex justify-center items-center rounded-3xl bg-table-pagination/[15%]'>1</div>
          <div className='w-[23px] font-medium text-[.75rem] leading-[15.9px] text-black h-[32px] p-2 gap-2.5 flex justify-center items-center rounded-3xl bg-table-pagination/[15%]'>2</div>
          <div className='w-[23px] font-medium text-[.75rem] leading-[15.9px] text-black h-[32px] p-2 gap-2.5 flex justify-center items-center rounded-3xl bg-table-pagination/[15%]'>3</div>
          <div className='w-[23px] font-medium text-[.75rem] leading-[15.9px] text-black h-[32px] p-2 gap-2.5 flex justify-center items-center rounded-3xl bg-table-pagination/[15%]'>...</div>
        </div>
        <button className='text-table-highlights duration-200 hover:underline cursor-pointer'>Next</button>
      </div>
    </div>
  )
}

export default Pagination