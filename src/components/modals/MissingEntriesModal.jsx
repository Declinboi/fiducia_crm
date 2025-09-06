import React from 'react'
import Button from '../button/Button'
import cancel from '../../assets/icons/cancel-icon.webp'
import upload from '../../assets/icons/upload-icon.webp';
import { BsCheck2Circle } from 'react-icons/bs';
import MissingEntriesTable from '../table/MissingEntriesTable';



const MissingEntriesModal = ({isInvalidEntries, setIsInvalidEntries, setIsMissingEntries}) => {
  return (
    
   <div className='flex flex-col justify-start items-start w-full xl:h-[852px] py-5 px-10 rounded-3xl bg-gray-eight gap-7'>
         <div className='flex justify-between items-center w-full'>
            <h1 className='text-[1.5rem] font-medium text-light-text leading-[30.24px] font-outfit'>View missing entries</h1>
            <Button onClick={() => setIsMissingEntries(false)} className='w-[119px] h-[54px] py-[15px] px-[24px] rounded-2xl bg-white border-gray-nine flex justify-center items-center gap-3 font-outfit cursor-pointer'>
                <img width={24} height={24} src={cancel} alt="Cancel Icon" />
                <p className='text-[.75rem] font-medium leading-[17.64px] text-light-text'>Close</p>
            </Button>
        </div>
        <div className='w-full flex flex-col lg:flex-row justify-between items-start gap-10 h-full'>
            <div className='w-full bg-white rounded-3xl h-full px-5 py-4 flex flex-col justify-start items-start gap-10'>
                <div className='flex flex-col justify-start items-start gap-3 w-full'>
                    <div className='w-full flex justify-start items-center'>
                        <h1 className='text-gray-ten w-[18%] xl:w-[12%] leading-6 font-outfit font-semibold text-[1rem]'>Entry Details</h1>
                        <div className='w-full h-[1px] bg-button-border-ash'></div>
                    </div>
                    <p className='text-gray-eleven font-outfit font-normal leading-[18.2px] text-[.875rem]'>Fill missing entries by clicking on the field with a red dash</p>
                </div>
                <MissingEntriesTable/>
                <div className='flex justify-end items-end w-full pt-5 border-t border-button-border-ash'>
                    <Button className='bg-primary w-full md:w-[287px] h-[54px] rounded-2xl py-[15px] px-[54px] text-white font-normal text-[.875rem] leading-[17.64px] flex justify-center items-center gap-2'>
                        <BsCheck2Circle size={22} />
                        <p>Save updated entries</p>
                    </Button>
                </div>
            </div>
        </div>
   </div>
  )
}

export default MissingEntriesModal