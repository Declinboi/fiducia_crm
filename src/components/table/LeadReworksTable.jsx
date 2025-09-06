import React, { useState } from 'react'
import Pagination from '../pagination/Pagination'
import { MdKeyboardDoubleArrowUp } from 'react-icons/md'
import { awaitLeads } from '../../constants/awaitLeads'
import { AnimatePresence } from 'motion/react'
import * as motion from "motion/react-client";
import PaginationTwo from '../pagination/PaginationTwo'
import AwaitLeadsModal from '../modals/AwaitLeadsModal'
import { leadReworks } from '../../constants/leadReworks'

 const LeadReworksTable = () => {
    const [currentId, setCurrentId] = useState("");
    const [isVisible, setIsVisible] = useState(false);
   return (
     <div className='w-full'>
       <div className='overflow-x-auto w-full'>
         <table className='min-w-[1000px] xl:w-full table-auto'>
           <thead>
             <tr className='p-4 text-center h-[45px]'>
               <th scope='col' className='text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]'>SN</th>
               <th scope='col' className='text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]'>Lead ID</th>
               <th scope='col' className='text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]'>Customer Name</th>
               <th scope='col' className='text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]'>Status Before Return</th>
               <th scope='col' className='text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]'>Feedback Notes</th>
               <th scope='col' className='text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]'>Rework Deadline</th>
               <th scope='col' className='text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]'>Actions</th>
             </tr>
           </thead>
           <tbody>
               {
                   leadReworks.map((lead) => (
                       <tr key={lead.id} className='border-b border-table-border font-outfit text-table-data text-left text-[.75rem] leading-[18px] h-[66px]'>
                           <td className='py-2 px-4'>{lead.id + '.'}</td>
                           <td className='py-2 px-4 text-primary'>{lead.leadId}</td>
                           <td className='py-2 px-2 uppercase w-[186px]'>
                            <p className='w-[147px]'>{
                                lead.customerName.length > 34 ? lead.customerName.substring(0,34) + '...' : lead.customerName    
                            }</p>
                           </td>
                            <td className='py-2 px-4 w-[164px]'>{lead.statusBefore}</td>

                            <td className='py-2 px-2 flex justify-center items-center h-[66px]'>
                                <p className='w-[92px]'>{lead.feedbackNotes}</p>
                            </td>
                           <td className='py-2 px-2 w-[149px] text-center'>{lead.deadline}</td>
                            <td className='px-2 py-4 flex justify-center items-center relative'>
                                <motion.button
                                    className='bg-gray-sixteen cursor-pointer w-[24px] h-[24px] rounded-[9px] flex justify-center items-center'
                                    onClick={() => {
                                        setIsVisible(!isVisible);
                                        setCurrentId(lead.id);
                                    }}
                                    whileTap={{ y: 1 }}
                                >
                                    <MdKeyboardDoubleArrowUp className={`text-primary transition-all text-[1.25rem] ${isVisible && currentId === lead.id ? 'rotate-[180deg]' : 'rotate-0'}`} />
                                </motion.button>
                            </td>
                            {
                                currentId === lead.id ? (
                                    <AnimatePresence initial={false}>
                                        {isVisible ? (
                                            <motion.div
                                                initial={{ opacity: 0, scale: 0 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                exit={{ opacity: 0, scale: 0 }}
                                                key="box"
                                            >
                                               <AwaitLeadsModal/>
                                            </motion.div>
                                        ) : null}
                                    </AnimatePresence>
                                ) : (
                                    <>
                                    </>
                                )
                            }
                       </tr>
                   ))
               }   
           </tbody>
         </table>
       </div>
       <PaginationTwo/>
     </div>
   )
 }

 export default LeadReworksTable