import { AnimatePresence } from 'motion/react'
import React, { useState } from 'react'
import { IoIosArrowForward } from 'react-icons/io'
import SelectLeadsModal from './SelectLeadsModal';
import Button from '../button/Button';
// import * as motion from "motion/react-client";

const AwaitLeadsModal = ({ setIsVisible, setIsDeleteLeadEntry }) => {
    // const [isAssignLead, setIsAssignLead] = useState(false);
    // isInvalidEntries={isInvalidEntries} setIsInvalidEntries={setIsInvalidEntries}
  return (
    <div className='w-[240px] p-3 h-[164px] bg-white shadow-[0px_4px_8px_0px_rgba(0,0,0,0.04)] rounded-3xl border border-button-border-ash transition-all absolute right-[2%] z-50 mt-5 flex flex-col justify-start items-start gap-3'>
        <Button
            className='hover:bg-modal-hover w-full rounded-xl h-[50px] p-4 flex justify-between items-center gap-3 cursor-pointer'
        >
            <p className='font-outfit font-normal text-[.875rem] leading-[17.64px] text-light-text'>Continue Onboarding</p>
        </Button>

        <Button
            onClick={() => {
                setIsVisible(false);
                setIsDeleteLeadEntry(true)
            }}
            className='hover:bg-modal-hover w-full rounded-xl h-[50px] p-4 flex justify-between items-center gap-3 cursor-pointer'
        >
            <p className='font-outfit font-normal text-[.875rem] leading-[17.64px] text-light-text'>Delete Lead</p>
        </Button>
    </div>
  )
}

export default AwaitLeadsModal