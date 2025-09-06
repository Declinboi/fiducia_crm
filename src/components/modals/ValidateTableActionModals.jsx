import { AnimatePresence } from 'motion/react'
import React, { useState } from 'react'
import { IoIosArrowForward } from 'react-icons/io'
import * as motion from "motion/react-client";
import SelectLeadsModal from '../../components/modals/SelectLeadsModal';

const ValidateTableActionModals = ({isInvalidEntries, setIsInvalidEntries, isMissingEntries, setIsMissingEntries}) => {
    const [isAssignLead, setIsAssignLead] = useState(false);
    // isInvalidEntries={isInvalidEntries} setIsInvalidEntries={setIsInvalidEntries}
  return (
    <div className='w-[269px] p-3 h-[198px] bg-white shadow-[0px_4px_8px_0px_rgba(0,0,0,0.04)] rounded-3xl border border-button-border-ash transition-all absolute right-[1px] z-40 mt-16 flex flex-col justify-start items-start gap-2'>
        <motion.button
            className='bg-modal-hover w-full rounded-xl h-[50px] p-4 flex justify-between items-center gap-3 cursor-pointer'
            onClick={() => setIsInvalidEntries(true)}
            whileTap={{ y: 1 }}
        >
            <p className='font-outfit font-normal text-[.875rem] leading-[17.64px] text-light-text'>Review invalide entries</p>
            <IoIosArrowForward className='text-light-text text-[1rem]' />
        </motion.button>

        <motion.button
            className='bg-modal-hover w-full rounded-xl h-[50px] p-4 flex justify-between items-center gap-3 cursor-pointer'
            onClick={() => setIsMissingEntries(true)}
            whileTap={{ y: 1 }}
        >
            <p className='font-outfit font-normal text-[.875rem] leading-[17.64px] text-light-text'>View missing entries</p>
            <IoIosArrowForward className='text-light-text text-[1rem]' />
        </motion.button>

        <div className='relative w-full'>
            <motion.button
                className='bg-modal-hover w-full rounded-xl h-[50px] p-4 flex justify-between items-center gap-3 cursor-pointer'
                onClick={() => setIsAssignLead(!isAssignLead)}
                whileTap={{ y: 1 }}
            >
                <p className='font-outfit font-normal text-[.875rem] leading-[17.64px] text-light-text'>Assign lead</p>
                <IoIosArrowForward className='text-light-text text-[1rem]' />
            </motion.button>
            <AnimatePresence initial={false}>
                {isAssignLead ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0 }}
                        key="box"
                    >
                      <SelectLeadsModal />
                    </motion.div>
                ) : null}
            </AnimatePresence>
        </div>
    </div>
  )
}

export default ValidateTableActionModals