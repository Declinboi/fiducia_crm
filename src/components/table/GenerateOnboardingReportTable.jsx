import React, { useState } from "react";
import { MdOutlineCancel } from "react-icons/md";
import emptyIcon from "../../assets/icons/empty-file-icon.webp";
import { PiChecks } from "react-icons/pi";
import PaginationThree from "../pagination/PaginationThree";
import { RiErrorWarningLine } from "react-icons/ri";

const GenerateOnboardingReportTable = ({onBoardingReview}) => {

  return (
    <div className="w-full">
      <div className="overflow-x-auto w-full">
        {onBoardingReview.length === 0 ? (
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
          <table className="min-w-[1000px] xl:w-full table-auto">
            <thead>
              <tr className="p-4 text-left h-[45px]">
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">SN</th>
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">Lead ID</th>
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">Customer Name</th>
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">Lead Type</th>
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">Lead Priority</th>
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">Relationship Manager</th>
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">Start Date</th>
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">Pending Task</th>
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">Authorizer Status</th>
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">Approval Date</th>
              </tr>
            </thead>
            <tbody>
              {onBoardingReview.map((lead, index) => (
                <tr
                  key={lead.id || index}
                  className="border-b border-table-border font-outfit text-table-data text-center font-normal text-[.75rem] leading-[18px] h-[66px]"
                >
                  <td className="py-2 px-4">{lead.id + "."}</td>
                  <td className="py-2 px-4 text-left w-[112px]">{lead.leadId}</td>
                  <td className="py-2 px-2 text-left w-[112px] uppercase">
                    <p className="w-[147px]">
                      {lead.customerName.length > 34
                        ? lead.customerName.substring(0, 34) + "..."
                        : lead.customerName}
                    </p>
                  </td>
                  <td className="py-2 px-4 w-[122px] text-left">{lead.leadType}</td>
                  <td className="py-2 px-4 w-[122px]">{lead.leadPriority}</td>
                  <td className="py-2 px-4 w-[122px]">{lead.relManager}</td>
                  <td className="py-2 px-2 w-[149px]">{lead.startDate}</td>
                  <td className="py-2 px-4 w-[112px] text-light-text-two">{lead.pendingTask}</td>
                  <td className="py-2 px-2 flex justify-center items-center h-[66px] w-[148.5px]">
                    <p
                      className={`py-2 px-2 flex justify-center items-center font-normal gap-1 ${
                        lead.authStatus === "Approved"
                          ? "bg-green-two text-good"
                          : lead.authStatus === "Pending Approval"
                          ? "bg-orange-background text-orange"
                          : "bg-red-status text-red-text"
                      } rounded-2xl text-[.75rem] leading-[18px] h-[26px] text-left`}
                    >
                      
                      {
                        lead.authStatus === 'Approved' && (<PiChecks className="text-good text-[.875rem]"/>)
                      }
                      {
                        lead.authStatus === 'Pending Approval' && (<RiErrorWarningLine className="text-orange text-[.875rem]"/>)
                      }
                      {
                        lead.authStatus === 'Rework Needed' && (<MdOutlineCancel className="text-red-text text-[.875rem]" />)
                      }
                      {lead.authStatus}
                    </p>
                  </td>
                  <td className="py-2 px-2 w-[149px]">{lead.approvalDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <PaginationThree />
    </div>
  );
};

export default GenerateOnboardingReportTable;
