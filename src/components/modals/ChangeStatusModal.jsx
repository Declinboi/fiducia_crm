import React, { useState } from 'react'
import * as motion from "motion/react-client";
import { AnimatePresence } from 'motion/react';
import ChangeStatusList from './ChangeStatusList';
import CustomDatePicker from '../../components/modals/CustomDatePicker';
import ChangePriorityList from './ChangePriorityList';
import AssignLeadsToModal from './AssignLeadsToModal';

const ChangeStatusModal = ({deleteModal, setDeleteModal}) => {
    const [isChangedStatus, setIsChangedStatus] = useState(false);
    const [isChangedPriority, setIsChangedPriority] = useState(false);
    const [isChangeDate, setIsChangeDate] = useState(false);
    const [selectModal, setSelectModal] = useState(false);

  return (
    <div className='w-[211px] p-4 lg:h-[322px] bg-white shadow-[0px_4px_8px_0px_rgba(0,0,0,0.04)] rounded-3xl border border-button-border-ash transition-all absolute z-40 mt-2 flex flex-col justify-start items-start gap-2'>
        
        <div className='relative w-full'>
            <motion.button
                className='w-full'
                onClick={() => setSelectModal(!selectModal)}
                whileTap={{ y: 1 }}
            >   
                <div className='hover:bg-blue-five border border-modal-border w-full rounded-xl h-[50px] py-4 px-5 flex justify-start items-start gap-3 cursor-pointer'>
                    <p className='font-outfit font-normal text-[.875rem] leading-[17.64px] text-light-text'>Assign lead to</p>
                </div>
            </motion.button>
            <AnimatePresence initial={false}>
                {selectModal ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0 }}
                        key="box"
                    >
                        <AssignLeadsToModal />
                    </motion.div>
                ) : null}
            </AnimatePresence>
        </div>

        <div className='relative w-full'>
            <AnimatePresence initial={false}>
                {isChangedStatus ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0 }}
                        key="box"
                  className="fixed w-full left-0 top-0 right-0 bg-light-text/75 z-40 text-white p-10 lg:p-18 h-full overflow-auto"

                    >
                    <ChangeStatusList />
                    </motion.div>
                ) : null}
            </AnimatePresence>
            <motion.button
                className='w-full'
                onClick={() => setIsChangedStatus(!isChangedStatus)}
                whileTap={{ y: 1 }}
            >   
                <div className='hover:bg-blue-five border border-modal-border w-full rounded-xl h-[50px] py-4 px-5 flex justify-start items-start gap-3 cursor-pointer'>
                    <p className='font-outfit font-normal text-[.875rem] leading-[17.64px] text-light-text'>Change status</p>
                </div>
            </motion.button>
        </div>
        <div className='relative w-full'>
            <AnimatePresence initial={false}>
                {isChangeDate ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0 }}
                        key="box"
                    >
                    <CustomDatePicker setIsChangeDate={setIsChangeDate} isChangeDate={isChangeDate} />
                    </motion.div>
                ) : null}
            </AnimatePresence>
            <motion.button
                className='w-full'
                onClick={() => setIsChangeDate(!isChangeDate)}
                whileTap={{ y: 1 }}
            >  
                <div className='hover:bg-blue-five border border-modal-border w-full rounded-xl h-[50px] py-4 px-5 flex justify-start items-start gap-3 cursor-pointer'>
                    <p className='font-outfit font-normal text-[.875rem] leading-[17.64px] text-light-text'>Change date</p>
                </div>
            </motion.button>
        </div>
            <motion.button
                className='hover:bg-blue-five border border-modal-border w-full rounded-xl h-[50px] py-4 px-5 flex justify-start items-start gap-3 cursor-pointer'
                onClick={() => setDeleteModal(!deleteModal)}
                whileTap={{ y: 1 }}
            >   
                <p className='font-outfit font-normal text-[.875rem] leading-[17.64px] text-light-text'>Delete lead</p>
            </motion.button>
        
            <div className='relative w-full'>
                <AnimatePresence initial={false}>
                    {isChangedPriority ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0 }}
                            key="box"
                        >
                        <ChangePriorityList />
                        </motion.div>
                    ) : null}
                </AnimatePresence>
                <motion.button
                    className='w-full'
                    onClick={() => setIsChangedPriority(!isChangedPriority)}
                    whileTap={{ y: 1 }}
                >   
                    <div className='hover:bg-blue-five border border-modal-border w-full rounded-xl h-[50px] py-4 px-5 flex justify-start items-start gap-3 cursor-pointer'>
                        <p className='font-outfit font-normal text-[.875rem] leading-[17.64px] text-light-text'>Change priority</p>
                    </div>
                </motion.button>
            </div>
    </div>
  )
}

export default ChangeStatusModal