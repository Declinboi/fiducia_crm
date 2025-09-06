import React from 'react'
import Card from '../card/Card'
import { HiMiniXMark } from 'react-icons/hi2'
import { IoIosArrowDown, IoIosArrowForward } from 'react-icons/io'
import Button from '../button/Button'
import { MdOutlineCancel } from 'react-icons/md'
import doc from '../../assets/dashboard/document.webp';

const DocumentPreviewModal = ({showDocPreview, setShowDocPreview}) => {
  return (
    <Card className='bg-white border border-gray-ninteen rounded-xl w-[75%] xl:w-[563px] xl:h-[627px] flex flex-col justify-start items-start gap-6 p-3 xl:p-6 overflow-y-auto z-50 mb-6'>
        <div className='w-full flex flex-col justify-start items-center gap-8'>
            <div className='flex justify-between items-center w-full gap-3'>
                <h1 className='font-outfit font-medium leading-9 text-[1.5rem] text-light-text'>Document Preview</h1>
                <div onClick={() => {
                        setShowDocPreview(false)
                    }} className='cursor-pointer w-8 h-8 rounded-xl bg-gray-background-two flex justify-center items-center'>
                    <HiMiniXMark className='text-black text-[1.25rem]'/>
                </div>
            </div>
            <div className='w-full h-[1px] rounded-3xl bg-gray-border-two'></div>
        </div>
        <div className='w-full flex justify-start items-center gap-3'>
            <p className='text-light-text font-outfit text-[.875rem] leading-[21px]'>John_Doe_Bank_Statement.Pdf</p>
            <IoIosArrowDown className='text-primary text-[1.25rem' />
        </div>
        
        <img className='w-full h-full' src={doc} alt="Document Preview" />

        <div className='flex flex-wrap justify-end items-center gap-6 w-full'>
            <Button className='cursor-pointer text-white font-outfit w-full xl:w-[172px] h-[56px] px-3 py-2 flex justify-center items-center gap-2.5 rounded-2xl font-medium leading-[17.64px] text-[.875rem] bg-red-text'>
                <MdOutlineCancel className='text-[.125rem]' />
                <p>Decline</p>
            </Button>
            <Button className='cursor-pointer text-white font-outfit w-full xl:w-[172px] h-[56px] px-3 py-2 flex justify-center items-center gap-2.5 rounded-2xl font-medium leading-[17.64px] text-[.875rem] bg-good'>
                <p>Approve</p>
                <IoIosArrowForward className='text-[1.25rem]'/>
            </Button>
        </div>
    </Card>
  )
}

export default DocumentPreviewModal