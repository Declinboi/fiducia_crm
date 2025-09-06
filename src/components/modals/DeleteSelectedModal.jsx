import React from 'react'
import Button from '../button/Button'
import cancel from '../../assets/icons/cancel-icon.webp'

const DeleteSelectedModal = ({deleteModal, setDeleteModal}) => {
  return (
    <div className='fixed w-[547px] h-[418px] z-[99] flex justify-center items-center'>
        <div className='bg-white font-jakarta w-[80%] xl:w-[547px] h-[480px] rounded-2xl py-6 px-6 flex flex-col gap-12 justify-center items-center text-center'>
            <div className='flex flex-col justify-center items-center gap-4'>
              {/* <img width={33.33} height={33.33} src={check} alt="Check Icon" /> */}
              <h1 className='font-medium leading-[30.24px] text-[1.5rem] text-light-text'>Confirm you want to delete selected leads?</h1>
              <p className='text-gray-eleven font-normal leading-[35px] text-[.875rem] w-full xl:w-[379px]'>
                This move cannot be undone. .
              </p>
            </div>
            <div className='flex justify-center items-center gap-6'>
                <Button className='cursor-pointer lg:w-[172px] bg-primary h-[64px] flex justify-center items-center text-white rounded-3xl font-normal leading-[20.16px] text-[1rem]'>Delete</Button>
                <Button onClick={() => setDeleteModal(false)} className='cursor-pointer lg:w-[172px] bg-white border border-button-border-ash h-[64px] flex justify-center items-center gap-2 rounded-3xl font-normal leading-[20.16px] text-[1rem] text-red-text'>
                    <img width={24} height={24} src={cancel} alt="Cancel Icon" />
                    Cancel
                </Button>
            </div>
        </div>
    </div>
  )
}

export default DeleteSelectedModal