import React from 'react'
import Button from '../../button/Button'
import check from '../../../assets/dashboard/modals/check-icon.webp';

const NewLeadCreated = ({ setIsLeadCreated }) => {
  return (
    <div className='fixed w-full h-screen top-0 left-0 bottom-0 z-40 right-0 bg-light-text/[50%] flex justify-center items-center'>
        <div className='bg-white font-outfit w-[80%] xl:w-[547px] h-[480px] rounded-2xl py-6 px-5 flex flex-col gap-12 justify-center items-center text-center'>
            <div className='flex flex-col justify-center items-center gap-4'>
              <img width={33.33} height={33.33} src={check} alt="Check Icon" />
              <h1 className='font-medium leading-[30.24px] text-light-text text-2xl'>New Lead Created Successfully</h1>
              <p className='text-gray-eleven font-normal leading-[35px] text-[.875rem] w-full xl:w-[379px]'>
                  New lead details has been created successfully. <br/>Lead ID: <span className='text-light-text font-medium'>45940302456NL</span>
              </p>
            </div>
            <Button onClick={() => setIsLeadCreated(false)} className='w-[172px] bg-primary h-[64px] flex justify-center items-center text-white rounded-3xl font-bold leading-[20.16px] text-[1rem]'>Done</Button>
        </div>
    </div>
  )
}

export default NewLeadCreated