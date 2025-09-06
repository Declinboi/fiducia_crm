import React, { useState } from "react";
import { MdKeyboardDoubleArrowUp, MdOutlineCancel } from "react-icons/md";
import { leadDetailsHistory } from "../../constants/leadDetailsHistoryTable";
import { AnimatePresence, motion } from "framer-motion";
import emptyIcon from "../../assets/icons/empty-file-icon.webp";
import Pagination from "../pagination/Pagination";
import LeadDetailsHistoryModal from "../modals/LeadDetailsHistoryModal";
import DocumentReviewComplianceModal from "../modals/DocumentReviewComplianceModal";
import { docReviewStatus } from "../../constants/documentReviewStatus";
import { PiChecks } from "react-icons/pi";

const LegalReviewStatusUpdatesTable = () => {
  const [currentId, setCurrentId] = useState("");
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="w-full">
      <div className="overflow-x-auto w-full">
        {docReviewStatus.length === 0 ? (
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
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">Document Type</th>
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">Rejected Date</th>
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">Comments</th>
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">Last Updated By</th>
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">Review Status</th>
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {docReviewStatus.map((lead, index) => (
                <tr
                  key={lead.id || index}
                  className="border-b border-table-border font-outfit text-table-data text-left text-[.75rem] leading-[18px] h-[66px]"
                >
                  <td className="py-2 px-4">{lead.id + "."}</td>
                  <td className="py-2 px-4">{lead.leadId}</td>
                  <td className="py-2 px-2 uppercase w-[186px]">
                    <p className="w-[147px]">
                      {lead.customerName.length > 34
                        ? lead.customerName.substring(0, 34) + "..."
                        : lead.customerName}
                    </p>
                  </td>
                  <td className="py-2 px-4 w-[122px]">{lead.docType}</td>
                  <td className="py-2 px-2 w-[149px]">{lead.rejectedDate}</td>
                  <td className="py-2 px-2 w-[149px]">{lead.comments}</td>
                  <td className="py-2 px-2 w-[149px]">{lead.lastUpdatedBy}</td>
                  <td className="py-2 px-2 h-[66px] w-[148.5px]">
                    <div className="flex justify-center items-center">
                      <p
                        className={`py-2 px-2 flex w-fit justify-center items-center gap-2 ${
                          lead.reviewStatus === "Resubmitted"
                            ? "bg-green-two text-good"
                            : lead.reviewStatus === "Pending"
                            ? "bg-orange-background text-orange"
                            : "bg-red-status text-red-text"
                        } rounded-2xl text-[.75rem] leading-[18px] h-[26px] text-left`}
                      >
                        
                        {
                          lead.reviewStatus === 'Resubmitted' && (<PiChecks className="text-good text-[1.25rem]"/>)
                        }
                        {
                          lead.reviewStatus === 'Pending' && (<span
                          className={`bg-pending-text w-2 h-2 rounded-3xl`}></span>)
                        }
                        {
                          lead.reviewStatus === 'Overdue' && (<MdOutlineCancel className="text-red-text text-[1.25rem]" />)
                        }
                        {lead.reviewStatus}
                      </p>
                    </div>
                  </td>
                  <td className="px-2 py-4 ">
                    <div className="justify-center items-center relative flex">
                      <motion.button
                        className="bg-gray-sixteen cursor-pointer w-[24px] h-[24px] rounded-[9px] flex justify-center items-center"
                        onClick={() => {
                          setIsVisible(!isVisible);
                          setCurrentId(lead.id);
                        }}
                        whileTap={{ y: 1 }}
                      >
                        <MdKeyboardDoubleArrowUp
                          className={`text-primary transition-all text-[1.25rem] ${
                            isVisible && currentId === lead.id
                              ? "rotate-[180deg]"
                              : "rotate-0"
                          }`}
                        />
                      </motion.button>
                    </div>
                  </td>

                  {/* {currentId === lead.id && isVisible && (
                    <AnimatePresence initial={false}>
                      <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0 }}
                        key="box"
                      >
                        <DocumentReviewComplianceModal docCompliance={docCompliance} setDocCompliance={setDocCompliance} />
                      </motion.div>
                    </AnimatePresence>
                  )} */}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <Pagination />
    </div>
  );
};

export default LegalReviewStatusUpdatesTable;
