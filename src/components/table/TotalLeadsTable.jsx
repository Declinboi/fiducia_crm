import React from 'react'
import { totalLead } from '../../constants/totalLeads'
import Pagination from '../pagination/Pagination'
import emptyIcon from "../../assets/icons/empty-file-icon.webp";

const TotalLeadsTable = ({search}) => {
    
  return (
    <div className='w-full'>
      <div className='overflow-x-auto w-full'>
        {totalLead.length === 0 ? (
            <div className="h-[378px] w-full flex flex-col justify-center items-center text-center gap-12">
              <img width={40} height={40} src={emptyIcon} alt="Empty Icon" />
              <h1 className="leading-[30.24px] text-[1.5rem] font-medium font-outfit text-light-text">
                No Entry Available
              </h1>
              <p className="font-outfit font-normal text-[.875rem] leading-[21px] text-gray-thirteen">
                New entries will be updated here as soon as they are available
              </p>
            </div>
        ) : (
          <table className='min-w-[1000px] xl:w-full table-auto'>
            <thead>
              <tr className='p-4 text-center h-[45px]'>
                <th scope='col' className='text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]'>Lead ID</th>
                <th scope='col' className='text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]'>Lead name</th>
                <th scope='col' className='text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]'>Lead status</th>
                <th scope='col' className='text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]'>Lead priority</th>
                <th scope='col' className='text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]'>Created date</th>
                <th scope='col' className='text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]'>Follow up date</th>
                <th scope='col' className='text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]'>Opertations inputter</th>
              </tr>
            </thead>
            <tbody>
                {
                    totalLead.filter(lead => 
                                    lead.leadName.toLowerCase().includes(search?.toLowerCase() || '') ||
                                    lead.leadStatus.toLowerCase().includes(search?.toLowerCase() || '') ||
                                    lead.inputter.toLowerCase().includes(search?.toLowerCase() || '') ||
                                    lead.leadPriority.toLowerCase().includes(search?.toLowerCase() || '')
                                  ).map((lead) => (
                        <tr key={lead.id} className='border-b border-table-border font-outfit text-table-data text-center font-medium text-[.875rem] leading-[21px] h-[68px]'>
                            <td className='py-2 px-4'>{lead.leadId}</td>
                            <td className='py-2 px-4'>{lead.leadName}</td>
                            <td className='py-2 px-2 flex justify-center items-center h-[68px]'>
                                <p className={`py-2 px-2 flex justify-center items-center gap-2 ${lead.leadStatus === 'Completed' ? 'bg-green-two text-good'  
                                        : lead.leadStatus === 'Pending' 
                                        ? 'bg-orange-background text-orange' : 'bg-red-status text-red-text'} rounded-2xl w-[99px] text-[.75rem] leading-[18px] font-medium h-[26px] text-center`}>
                                    <span className={`${lead.leadStatus === 'Completed' 
                                        ? 'bg-good' 
                                        : lead.leadStatus === 'Pending' 
                                        ? 'bg-pending-text' 
                                        : 'bg-red-text'} w-2 h-2 rounded-3xl`}></span>
                                    {lead.leadStatus}
                                </p>
                            </td>
                            <td className='py-2 px-4'>{lead.leadPriority}</td>
                            <td className='py-2 px-4'>{lead.created}</td>
                            <td className='py-2 px-4'>{lead.format}</td>
                            <td className='py-2 px-4'>{lead.inputter}</td>
                        </tr>
                    ))
                }   
            </tbody>
          </table>
        )}
      </div>
      <Pagination/>
    </div>
  )
}

export default TotalLeadsTable