import React, { useState } from "react";
import PaginationThree from "../pagination/PaginationThree";
import * as motion from "motion/react-client";
import emptyIcon from "../../assets/icons/empty-file-icon.webp";
import { assignReviewPendingLeads } from "../../constants/assignReviewPendingLeads";
import ReviewSelection from "../modals/ReviewSelection";
import ReviewelectionTwo from "../modals/ReviewelectionTwo";

const AwaitingApprovalAssignReviewLeadsTable = ({setIsBulkStatus}) => {
  // const [currentId, setCurrentId] = useState("");
  // const [text, setText] = useState("Select Inputter")

  return (
    <div className="w-full">
      <div className="overflow-x-auto w-full">
        {assignReviewPendingLeads.length === 0 ? (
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
              <tr className="p-4 text-center h-[45px]">
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">SN</th>
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">Lead ID</th>
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">Customer Name</th>
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">Lead Type</th>
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">Received Date</th>
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">Lead Priority</th>
              </tr>
            </thead>
            <tbody>
              {assignReviewPendingLeads.map((lead, index) => (
                <tr
                  key={lead.id || index}
                  className="border-b border-table-border font-outfit text-table-data text-center font-medium text-[.75rem] leading-[18px] h-[66px]"
                >
                  <td className="py-2 px-4">{lead.id + '.'}</td>
                  <td className="py-2 px-4">{lead.leadId}</td>
                  <td className="py-2 px-2 uppercase w-[134px] text-left">
                    <p className="">
                      {lead.customerName.length > 30
                        ? lead.customerName.substring(0, 30) + "..."
                        : lead.customerName}
                    </p>
                  </td>
                  <td className="py-2 px-4">{lead.leadType}</td>

                  <td className="py-2 px-4">{lead.receivedDate}</td>
                  <td className="py-2 px-2 w-[149px]">{lead.leadPriority}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <div className="w-full flex flex-col justify-between items-center gap-2">
        {/* <ReviewelectionTwo setIsBulkStatus={setIsBulkStatus} /> */}
        <PaginationThree />
      </div>
    </div>
  );
};

export default AwaitingApprovalAssignReviewLeadsTable;
