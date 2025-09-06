import React, { useState } from 'react'
import Pagination from '../pagination/Pagination'
import { invalidEntries } from '../../constants/invalideEntries'
import { IoIosArrowDown, IoIosArrowForward } from 'react-icons/io'
import * as motion from "motion/react-client";
import { AnimatePresence } from 'motion/react';
import SelectLeadsModal from '../../components/modals/SelectLeadsModal';


const InvalideEntriesTable = () => {
    const [isSelectedEntries, setIsSelectedEntries] = useState(false);
    const [currentId, setCurrentId] = useState("");
    
  return (
    <div className='w-full relative'>
      <div className='overflow-x-auto w-full overflow-y-visible'>
        <table className='min-w-[1000px] xl:w-full table-auto'>
          <thead>
            <tr className='p-4 text-center h-[45px]'>
              <th scope='col' className='text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]'>Lead ID</th>
              <th scope='col' className='text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]'>Lead name</th>
              <th scope='col' className='text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]'>Invalid entries</th>
              <th scope='col' className='text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]'>Lead priority</th>
              <th scope='col' className='text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]'>Contact number</th>
              <th scope='col' className='text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]'>Company name</th>
              <th scope='col' className='text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]'>Opertations inputter</th>
              <th scope='col' className='text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]'>Assign lead</th>
            </tr>
          </thead>
          <tbody>
              {
                  invalidEntries.map((lead) => (
                      <tr key={lead.id} className='border-b border-table-border font-outfit text-table-data text-center font-medium text-[.875rem] leading-[21px] h-[68px]'>
                          <td className='py-2 px-4'>{lead.leadId}</td>
                          <td className={`py-2 px-4 ${lead.id === 1 ? 'text-red-text' : ''}`}>{lead.leadName}</td>
                          <td className={`py-2 px-2 flex justify-center items-center h-[68px] ${lead.invalidEntries < 5 ? 'text-red-text underline' : ''}`}>
                            {lead.invalidEntries}
                          </td>
                          <td className='py-2 px-4'>{lead.leadPriority}</td>
                          <td className={`py-2 px-4 ${lead.id === 1 ? 'text-red-text' : ''}`}>{lead.contactNumber}</td>
                          <td className='py-2 px-4'>{lead.companyName}</td>
                          <td className='py-2 px-4'>{lead.operationsInputter}</td>
                          <td className='py-2 px-4 flex justify-center items-center'>
                            <div className='w-full'>
                                    {
                                        currentId === lead.id && (
                                            <AnimatePresence initial={false}>
                                                {isSelectedEntries ? (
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
                                        )
                                    }
                                <motion.button
                                    onClick={() => {
                                        setIsSelectedEntries(!isSelectedEntries)
                                        setCurrentId(lead.id)
                                    }}
                                    whileTap={{ y: 1 }}
                                >
                                    <IoIosArrowDown className={`text-light-text transition-all text-[1.25rem] cursor-pointer ${isSelectedEntries && currentId === lead.id ? 'rotate-[180deg]' : 'rotate-0'}`}/>
                                </motion.button>
                                
                            </div>
                          </td>
                          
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

export default InvalideEntriesTable