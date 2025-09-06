import React from 'react'
import check from '../../assets/dashboard/modals/check-icon.webp';
import Button from '../button/Button';
import { MdOutlineCancel } from 'react-icons/md';

const DeleteLeadEntry = ({ setIsDeleteLeadEntry, setLeadEntryDeleted }) => {
  return (
    <div className='fixed w-full h-screen top-0 left-0 bottom-0 z-[99] right-0 bg-light-text/[50%] flex justify-center items-center'>
        <div className='bg-white font-outfit w-[80%] xl:w-[547px] h-[480px] rounded-2xl py-6 px-5 flex flex-col gap-12 justify-center items-center text-center'>
            <div className='flex flex-col justify-center items-center gap-4'>
              <MdOutlineCancel className='text-red-text text-[2rem]'/>
              <h1 className='font-medium leading-[30.24px] text-2xl'>Delete Lead Entry</h1>
              <p className='text-gray-eleven font-normal leading-[30px] text-[.875rem] w-full xl:w-[379px]'>
                You are about to delete this lead entry with ID 40521. This action cannot be undone.
              </p>
            </div>

            <div className='flex flex-col justify-center items-center gap-6'>
                <Button onClick={() => {
                  setIsDeleteLeadEntry(false);
                  setLeadEntryDeleted(true);
                }} className='w-full lg:w-[343px] bg-red-text h-[56px] flex justify-center items-center text-white rounded-2xl font-bold leading-[20.16px] text-[1rem]'>Yes, Delete</Button>

                <Button onClick={() => setIsDeleteLeadEntry(false)} className='w-full lg:w-[313px] text-primary flex justify-center items-center font-normal leading-[24px] text-[1rem] cursor-pointer'>Go back</Button>
            </div>
        </div>
    </div>
  )
}

export default DeleteLeadEntry





    