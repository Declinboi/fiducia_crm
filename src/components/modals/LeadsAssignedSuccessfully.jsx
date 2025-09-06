import React from 'react'
import check from '../../assets/dashboard/modals/check-icon.webp';
import Button from '../button/Button';


const LeadsAssignedSuccessfully = () => {
  return (
    <div className='fixed w-full h-screen top-0 left-0 bottom-0 z-[99] right-0 bg-light-text/[50%] flex justify-center items-center'>
        <div className='bg-white font-outfit w-[80%] xl:w-[547px] h-[480px] rounded-2xl py-6 px-5 flex flex-col gap-12 justify-center items-center text-center'>
            <div className='flex flex-col justify-center items-center gap-4'>
              <img width={33.33} height={33.33} src={check} alt="Check Icon" />              
              <h1 className='font-medium leading-[30.24px] text-2xl'>Lead Assigned Successfully</h1>
              <p className='text-gray-eleven font-normal leading-[30px] text-[.875rem] w-full xl:w-[379px]'>
                Lead has been assigned successfully.
              </p>
              <p className='text-gray-eleven font-normal leading-[30px] text-[.875rem] w-full xl:w-[379px]'>
                Selected leads were assigned: <span className='font-semibold text-black'>John Doe</span>
              </p>
            </div>

            <div className='flex flex-col justify-center items-center gap-6'>
                <Button className='w-full lg:w-[343px] bg-primary h-[56px] flex justify-center items-center text-white rounded-2xl font-bold leading-[20.16px] text-[1rem]'>Done</Button>
            </div>
        </div>
    </div>
  )
}

export default LeadsAssignedSuccessfully





    