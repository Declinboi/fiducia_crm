import React from 'react'
import { leadStatusSubData } from '../../constants/leadStatusSubTableData'
import Pagination from '../pagination/Pagination'
import emptyIcon from "../../assets/icons/empty-file-icon.webp";

const LeadStatusSubTable = ({search}) => {
  // const filterTable = (search) => {
  //   leadStatusSubData.filter(search => leadStatusSubData.toLowerCase().includes(search))
  // }
  return (
    <div className='w-full'>
      <div className='w-full overflow-x-auto'>

        {leadStatusSubData.length === 0 ? (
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
          <table className='min-w-full'>
            <thead>
              <tr className=''>
                <th scope='col' className='p-4 text-left text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]'>Employee name</th>
                <th scope='col' className='p-4 text-center text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]'>Lead count</th>
                <th scope='col' className='p-4 text-center text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]'>Percentage total</th>
              </tr>
            </thead>
            <tbody>
              {
                leadStatusSubData.filter(leadStatus => 
                  leadStatus.employeeName.toLowerCase().includes(search?.toLowerCase() || '') ||
                  leadStatus.role.toLowerCase().includes(search?.toLowerCase() || '') ||
                  leadStatus.leadCount.toLowerCase().includes(search?.toLowerCase() || '')
                ).map((leadStatus) => (
                  <tr key={leadStatus.id} className='border-b border-table-border font-outfit text-table-data text-[.875rem]'>
                    <td className='p-4 text-left'>
                      <p className='font-normal leading-[21px]'>{leadStatus.employeeName}</p>
                      <p className='text-table-highlights font-normal leading-[15px] text-[0.625rem]'>({leadStatus.role})</p>
                    </td>
                    <td className='p-4 text-center font-medium leading-[21px]'>{leadStatus.leadCount}</td>
                    <td className='p-4 text-center font-medium leading-[21px]'>{leadStatus.percentageTotal}</td>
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

export default LeadStatusSubTable