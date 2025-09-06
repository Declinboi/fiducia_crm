import React, { useState } from 'react'
import arrowRight from '../../assets/icons/arrow-right-icon.webp';
import { AnimatePresence } from 'motion/react';
import * as motion from "motion/react-client"
import SingleLeadModal from './create-leads-modal/SingleLeadModal';
import { IoIosArrowForward } from 'react-icons/io';
import SelectLeadsModal from './SelectLeadsModal';
import ScheduleFollowUpModal from './ScheduleFollowUpModal';

const ManageLeadSettingsModal = ({editModal, setEditModal, assignLeadModal, setAssignLeadModal, isFollowUpTask, setIsFollowUpTask}) => {

    // const [isVisible, setIsVisible] = useState(false);

  return (
    <div className='w-[269px] p-3 h-[202px] bg-white shadow-[0px_4px_8px_0px_rgba(0,0,0,0.04)] rounded-3xl border border-button-border-ash transition-all absolute right-[2%] z-50 mt-2 flex flex-col justify-start items-start gap-2.5'>
        <div className='w-full'>
            <motion.button
                className={`w-full rounded-xl h-[50px] py-4 px-5 flex justify-between items-center gap-3 cursor-pointer bg-modal-bg border border-modal-border transition-all ${setEditModal ? 'bg-blue-five border border-modal-border' : 'bg-modal-bg border border-modal-border'}`}
                onClick={() => setEditModal(true)}
                whileTap={{ y: 1 }}
            >
                <p className='font-outfit font-normal text-[.875rem] leading-[17.64px] text-light-text'>Edit lead</p>
                <IoIosArrowForward size={14} className='text-light-text' />
            </motion.button>
        </div>

        <div className='relative w-full'>
            <motion.button
                className={`w-full transition-all rounded-xl h-[50px] border border-modal-border py-4 px-5 flex justify-between items-center gap-3 cursor-pointer bg-modal-bg`}
                onClick={() => setAssignLeadModal(!assignLeadModal)}
                whileTap={{ y: 1 }}
            >
                <p className='font-outfit font-normal text-[.875rem] leading-[17.64px] text-light-text'>Assign lead</p>
                <IoIosArrowForward size={14} className={`text-light-text transition-all ${setAssignLeadModal ? 'rotate-90' : 'rotate-0'}`} />
            </motion.button>
            <AnimatePresence initial={false}>
                {assignLeadModal ? (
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


        <div className='relative w-full'>
            <AnimatePresence initial={false}>
                {isFollowUpTask ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0 }}
                        key="box"
                    >
                        <ScheduleFollowUpModal />
                    </motion.div>
                ) : null}
            </AnimatePresence>
            <motion.button
                className=' w-full rounded-xl h-[50px] py-4 px-5 flex justify-between items-center gap-3 cursor-pointer bg-modal-bg border border-modal-border'
                onClick={() => setIsFollowUpTask(!isFollowUpTask)}
                whileTap={{ y: 1 }}
            >
                <p className='font-outfit font-normal text-[.875rem] leading-[17.64px] text-light-text'>Schedule follow up</p>
                <IoIosArrowForward size={14} className='text-light-text' />
            </motion.button>

        </div>
    </div>
  )
}

export default ManageLeadSettingsModal