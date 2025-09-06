import React, { useState } from 'react'
import Pagination from '../pagination/Pagination'
import { validateLeads } from '../../constants/validateLeads'
import { MdKeyboardDoubleArrowUp } from 'react-icons/md'
import { AnimatePresence } from 'motion/react'
import * as motion from "motion/react-client"
import ValidateTableActionModals from '../modals/ValidateTableActionModals'

const ValidateLeadsTable = ({isInvalidEntries, setIsInvalidEntries, isMissingEntries, setIsMissingEntries}) => {
    const [isVisible, setIsVisible] = useState(false);
    const [currentId, setCurrentId] = useState("");

  return (
    <div className='w-full'>
      <div className='overflow-x-auto xl:overflow-x-visible w-full'>
        <table className='min-w-[1000px] xl:w-full table-auto'>
          <thead>
            <tr className='p-2 text-center h-[45px]'>
              <th scope='col' className='text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]'>Lead ID</th>
              <th scope='col' className='text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]'>Lead name</th>
              <th scope='col' className='text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]'>Invalid entries</th>
              <th scope='col' className='text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]'>Lead priority</th>
              <th scope='col' className='text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]'>Contact number</th>
              <th scope='col' className='text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]'>Company name</th>
              <th scope='col' className='text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]'>Opertations inputter</th>
              <th scope='col' className='text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]'>Action</th>
            </tr>
          </thead>
          <tbody>
              {
                  validateLeads.map((lead) => (
                      <tr key={lead.id} className='border-b border-table-border font-outfit text-table-data text-center font-normal text-[.875rem] leading-[21px] h-[68px] relative'>
                          <td className='px-2 py-4'>{lead.leadId}</td>
                          <td className='px-2 py-4'>{lead.leadName}</td>
                          <td className='px-2 py-2'>{lead.invalidEntries}</td>
                          <td className='px-2 py-4'>{lead.leadPriority}</td>
                          <td className='px-2 py-4'>{lead.contactNumber}</td>
                          <td className='px-2 py-4'>{lead.companyName}</td>
                          <td className='px-2 py-4'>{lead.inputter}</td>
                          <td className='px-2 py-4'>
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
                                                <ValidateTableActionModals isInvalidEntries={isInvalidEntries} setIsInvalidEntries={setIsInvalidEntries} isMissingEntries={isMissingEntries} setIsMissingEntries={setIsMissingEntries} />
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
      <Pagination/>
    </div>
  )
}

export default ValidateLeadsTable