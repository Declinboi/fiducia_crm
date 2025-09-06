import React from 'react'
import Button from '../../button/Button'
import { HiOutlineArchiveBox } from 'react-icons/hi2'
import cancel from '../../../assets/icons/cancel-icon.webp'
import download from '../../../assets/icons/download-icon.webp';

const ButtonOptions = ({setNewLead}) => {
  return (
    <div className='flex flex-col flex-wrap sm:flex-row justify-start xl:justify-end items-center gap-6 w-full xl:w-auto'>
        <Button className='h-[54px] py-[15px] px-[24px] rounded-2xl bg-white border-gray-nine flex justify-center items-center gap-3 font-outfit cursor-pointer'>
            <img width={20} height={20} src={download} alt="Download Icon" />
            <p className='text-[.875rem] font-medium leading-[17.64px] text-light-text'>Import Leads Data</p>
        </Button>

        <Button className='h-[54px] py-[15px] px-[24px] rounded-2xl bg-white border-gray-nine flex justify-center items-center gap-3 font-outfit cursor-pointer'>
            <HiOutlineArchiveBox className='text-[1.5rem] text-light-text'/>
            <p className='text-[.875rem] font-medium leading-[17.64px] text-light-text'>Save for later</p>
        </Button>
        
        <Button onClick={() => setNewLead(false)} className='w-[119px] h-[54px] py-[15px] px-[24px] rounded-2xl bg-white border-gray-nine flex justify-center items-center gap-3 font-outfit cursor-pointer'>
            <img width={24} height={24} src={cancel} alt="Cancel Icon" />
            <p className='text-[.875rem] font-medium leading-[17.64px] text-light-text'>Close</p>
        </Button>
    </div>
  )
}

export default ButtonOptions