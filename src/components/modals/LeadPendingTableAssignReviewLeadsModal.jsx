import React, { useState } from 'react'
import * as motion from "motion/react-client"
import cancel from '../../assets/icons/cancel-icon.webp'
import { BsCheck2Circle } from 'react-icons/bs'
import Button from '../button/Button';
import CreateLeadModalLayout from './create-leads-modal/CreateLeadModalLayout';
import { AnimatePresence } from 'motion/react';
import ChangeStatusModal from './ChangeStatusModal';
import LeadPendingAssignReviewLeadsTable from '../table/LeadPendingAssignReviewLeadsTable';


const LeadPendingTableAssignReviewLeadsModal = ({isBulkLead, setIsBulkLead, isChangeStatus, setIsChangeStatus, deleteModal, setDeleteModal}) => {
    const [isChange, setIsChange] = useState(false);
    const [selectInputter, setSelectInputter] = useState(false);

  return (
   <CreateLeadModalLayout>
        <div className='flex justify-between items-center w-full'>
            <h1 className='text-[1.5rem] font-medium text-light-text leading-[30.24px] font-outfit'>Assign & Review Leads</h1>
            <div className='flex flex-col md:flex-row justify-start md:justify-center items-start md:items-center gap-4'>
                
                <div className='relative w-full'>
                    <motion.button
                        className='w-full'
                        onClick={() => setIsChange(!isChange)}
                        whileTap={{ y: 1 }}
                    >
                        
                    </motion.button>
                    <AnimatePresence initial={false}>
                        {isChange ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0 }}
                                key="box"
                            >
                            <ChangeStatusModal deleteModal={deleteModal} setDeleteModal={setDeleteModal} />
                            </motion.div>
                        ) : null}
                    </AnimatePresence>
                </div>

                <Button onClick={() => setIsChangeStatus(false)} className='w-[119px] h-[54px] py-[15px] px-[24px] rounded-2xl bg-white border-gray-nine flex justify-center items-center gap-3 font-outfit cursor-pointer'>
                    <img width={24} height={24} src={cancel} alt="Cancel Icon" />
                    <p className='text-[.75rem] font-medium leading-[17.64px] text-light-text'>Close</p>
                </Button>
            </div>
        </div>
        <div className='w-full flex flex-col lg:flex-row justify-between items-start gap-10 h-full'>
            <div className='w-full bg-white rounded-3xl h-full xl:h-[706px] px-5 py-4 flex flex-col justify-start items-start gap-8'>
                <div className='w-full flex flex-col justify-center items-start gap-2'>
                    <div className='w-full flex justify-start items-center'>
                        <h1 className='text-gray-ten w-[30%] xl:w-[13%] leading-6 font-outfit font-semibold text-[1rem]'>Selected leads</h1>
                        <div className='w-full h-[1px] bg-button-border-ash'></div>
                    </div>
                    <p className='text-[.875rem] text-light-text-two font-normal font-outfit leading-[18.2px]'>Review selected leads before changing status</p>
                </div>
                <LeadPendingAssignReviewLeadsTable selectInputter={selectInputter} setSelectInputter={setSelectInputter} />
                    <div className='flex justify-end items-end w-full pt-5 border-t border-button-border-ash'>
                        <Button className='bg-primary w-full md:w-[250px] h-[54px] rounded-2xl py-[15px] px-[54px] text-white font-normal text-[.875rem] leading-[17.64px] flex justify-center items-center gap-2'>
                            <BsCheck2Circle size={22} />
                            <p>Assign lead</p>
                        </Button>
                    </div>
            </div>
        </div>
   </CreateLeadModalLayout>
  )
}

export default LeadPendingTableAssignReviewLeadsModal