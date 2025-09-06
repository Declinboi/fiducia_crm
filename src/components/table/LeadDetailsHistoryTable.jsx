import React, { useState } from "react";
import PaginationTwo from "../pagination/PaginationTwo";
import { MdKeyboardDoubleArrowUp } from "react-icons/md";
import { leadDetailsHistory } from "../../constants/leadDetailsHistoryTable";
import { AnimatePresence, motion } from "framer-motion";
// import AwaitLeadsModal from "../modals/AwaitLeadsModal";
import emptyIcon from "../../assets/icons/empty-file-icon.webp";
import Pagination from "../pagination/Pagination";
import LeadDetailsHistoryModal from "../modals/LeadDetailsHistoryModal";

const LeadDetailsHistoryTable = ({leadHistoryDetails, setLeadHistoryDetails}) => {
  const [currentId, setCurrentId] = useState("");
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="w-full">
      <div className="overflow-x-auto w-full">
        {leadDetailsHistory.length === 0 ? (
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
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">Lead Type</th>
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">Customer Name</th>
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">Lead Source</th>
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">Docs Status</th>
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">Assign Date</th>
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">Lead Priority</th>
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {leadDetailsHistory.map((lead, index) => (
                <tr
                  key={lead.id || index}
                  className="border-b border-table-border font-outfit text-table-data text-left text-[.75rem] leading-[18px] h-[66px]"
                >
                  <td className="py-2 px-4">{lead.id + "."}</td>
                  <td className="py-2 px-4">{lead.leadId}</td>
                  <td className="py-2 px-4">{lead.leadType}</td>
                  <td className="py-2 px-2 uppercase w-[186px]">
                    <p className="w-[147px]">
                      {lead.customerName.length > 34
                        ? lead.customerName.substring(0, 34) + "..."
                        : lead.customerName}
                    </p>
                  </td>
                  <td className="py-2 px-2 w-[149px]">{lead.leadSource}</td>
                  <td className="py-2 px-2 flex justify-center items-center h-[66px]">
                    <p
                      className={`py-2 px-2 flex justify-center items-center gap-2 ${
                        lead.docsStatus === "Complete"
                          ? "bg-green-two text-good"
                          : lead.docsStatus === "Pending"
                          ? "bg-orange-background text-orange"
                          : "bg-red-status text-red-text"
                      } rounded-2xl w-[99px] text-[.75rem] leading-[18px] h-[26px] text-left`}
                    >
                      <span
                        className={`${
                          lead.docsStatus === "Complete"
                            ? "bg-good"
                            : lead.docsStatus === "Pending"
                            ? "bg-pending-text"
                            : "bg-red-text"
                        } w-2 h-2 rounded-3xl`}
                      ></span>
                      {lead.docsStatus}
                    </p>
                  </td>
                  <td className="py-2 px-2 w-[149px]">{lead.assignDate}</td>
                  <td className="py-2 px-2 w-[149px]">{lead.leadPriority}</td>
                  <td className="px-2 py-4 flex justify-center items-center relative">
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
                  </td>

                  {currentId === lead.id && isVisible && (
                    <AnimatePresence initial={false}>
                      <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0 }}
                        key="box"
                      >
                        <LeadDetailsHistoryModal leadHistoryDetails={leadHistoryDetails} setLeadHistoryDetails={setLeadHistoryDetails} />
                      </motion.div>
                    </AnimatePresence>
                  )}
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

export default LeadDetailsHistoryTable;
