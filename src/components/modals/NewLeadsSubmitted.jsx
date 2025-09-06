import React from 'react'
import check from '../../assets/dashboard/modals/check-icon.webp';
import Button from '../button/Button';

const NewLeadsSubmitted = ({ setIsSubmitted }) => {
  return (
    <div className='fixed w-full h-screen top-0 left-0 bottom-0 z-[99px] right-0 bg-light-text/[50%] flex justify-center items-center'>
        <div className='bg-white font-jakarta w-[80%] xl:w-[547px] h-[480px] rounded-2xl py-6 px-5 flex flex-col gap-12 justify-center items-center text-center'>
            <div className='flex flex-col justify-center items-center gap-6'>
              <img width={33.33} height={33.33} src={check} alt="Check Icon" />
              <h1 className='font-medium leading-[30.24px] text-2xl text-light-text'>Lead Submitted for Approval</h1>
              <p className='text-gray-eleven font-normal leading-[35px] text-[.875rem] w-full xl:w-[379px]'>
                Customer lead details and documents upload has been submitted to Legal & Compliance for further approval
              </p>
            </div>
            <div className='flex flex-col justify-center items-center gap-6'>
                <Button onClick={() => setIsSubmitted(false)} className='w-full lg:w-[313px] bg-primary h-[64px] flex justify-center items-center text-white rounded-3xl font-bold leading-[20.16px] text-[1rem]'>Done</Button>
                <p className='text-primary underline font-semibold leading-[20.16px] text-[1rem]'>Track Lead Application</p>
            </div>
        </div>
    </div>
  )
}

export default NewLeadsSubmitted





    