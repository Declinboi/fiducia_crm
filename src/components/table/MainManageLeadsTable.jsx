import React, { useState } from "react";
import PaginationTwo from "../pagination/PaginationTwo";
import { MdKeyboardDoubleArrowUp } from "react-icons/md";
import { awaitLeads } from "../../constants/awaitLeads";
import { AnimatePresence, motion } from "framer-motion";
import AwaitLeadsModal from "../modals/AwaitLeadsModal";
import emptyIcon from "../../assets/icons/empty-file-icon.webp";
import { mainManageLeads } from "../../constants/mainManageLeads";
import ManageLeadSettingsModal from "../modals/ManageLeadSettingsModal";
import ReviewSelection from '../modals/ReviewSelection';

const MainManageLeadsTable = ({checkedStatus, openModal, handleOpenModal, isChangeStatus, setIsChangeStatus, editModal, setEditModal, assignLeadModal, setAssignLeadModal, isFollowUpTask, setIsFollowUpTask, isVisible, setIsVisible}) => {
  const [currentId, setCurrentId] = useState("");

 

    const filteredData = mainManageLeads.filter((item) => {
        // Status filters
        if (checkedStatus.pending && item.status.toLowerCase() !== "incomplete") return false;
        if (checkedStatus.completed && item.status.toLowerCase() !== "complete") return false;
        if (checkedStatus.rework && item.lastActivity.toLowerCase() !== "rework") return false;

        // Priority checkedStatus
        if (checkedStatus.high && item.priority.toLowerCase() !== "high") return false;
        if (checkedStatus.medium && item.priority.toLowerCase() !== "medium") return false;
        if (checkedStatus.low && item.priority.toLowerCase() !== "low") return false;

        // Date-based checkedStatus (example: assuming you store timestamps later)
        // if (checkedStatus.today) {
        // }
        // if (checkedStatus.thisWeek) {
        // }
        // if (checkedStatus.customRange) {
        // }

        return true;
    });

  return (
    <div className="w-full flex flex-col gap-5">
      <div className="overflow-x-auto w-full">
        {mainManageLeads.length === 0 ? (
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
                {/* <th>Lead ID</th> */}
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">Customer Name</th>
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">Contact info</th>
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">Lead Type</th>
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">Priority</th>
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">Status</th>
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">Assigned to</th>
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">Last activity</th>
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((lead, index) => (
                <tr
                  key={lead.id || index}
                  className="border-b border-table-border font-outfit text-table-data text-left text-[.75rem] leading-[18px] h-[66px]"
                >
                  <td className="py-2 px-4">{lead.id + "."}</td>
                  <td className="py-2 px-2 uppercase w-[186px]">
                    <p className="w-[147px]">
                      {lead.customerName.length > 34
                        ? lead.customerName.substring(0, 34) + "..."
                        : lead.customerName}
                    </p>
                  </td>
                  <td className="py-2 px-4 text-primary">{lead.contactInfo}</td>
                  <td className="py-2 px-4">{lead.leadType}</td>

                  <td className="py-2 px-4">{lead.priority}</td>
                  <td className="py-2 px-2 flex justify-center items-center h-[66px]">
                    <p
                      className={`py-2 px-2 flex justify-center items-center gap-2 ${
                        lead.status === "Complete"
                          ? "bg-green-two text-good"
                          : "bg-red-status text-red-text"
                      } rounded-2xl text-[.75rem] leading-[18px] py-3 px-[15px] text-left`}
                    >
                      <span
                        className={`${
                          lead.status === "Complete"
                            ? "bg-good" : "bg-red-text"} w-2 h-2 rounded-3xl`}
                      ></span>
                      {lead.status}
                    </p>
                  </td>
                  <td className="py-2 px-2 w-[149px]">{lead.assignTo}</td>
                  <td className="py-2 px-4">{lead.lastActivity}</td>
                  <td className="px-2 py-4 flex justify-center items-center relative modal-content">
                    <motion.button
                      className="bg-gray-sixteen cursor-pointer w-[24px] h-[24px] rounded-[9px] flex justify-center items-center"
                      onClick={() => {
                        setIsVisible(!isVisible);
                        setCurrentId(lead.id);
                        handleOpenModal('lead settings')
                      }}
                      whileTap={{ y: 1 }}
                    >
                      <MdKeyboardDoubleArrowUp
                        className={`text-primary transition-all text-[1.25rem] ${
                          openModal === 'lead settings' && currentId === lead.id
                            ? "rotate-[180deg]"
                            : "rotate-0"
                        }`}
                      />
                    </motion.button>
                  </td>

                  {currentId === lead.id && isVisible && openModal === 'lead settings' && (
                    <AnimatePresence initial={false}>
                      <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0 }}
                        key="box"
                      >
                        <ManageLeadSettingsModal editModal={editModal} setEditModal={setEditModal} assignLeadModal={assignLeadModal} setAssignLeadModal={setAssignLeadModal} isFollowUpTask={isFollowUpTask} setIsFollowUpTask={setIsFollowUpTask} />
                      </motion.div>
                    </AnimatePresence>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <div className="w-full flex flex-col justify-between items-center gap-3">
        <ReviewSelection isChangeStatus={isChangeStatus} setIsChangeStatus={setIsChangeStatus} />
        <PaginationTwo />
      </div>
    </div>
  );
};

export default MainManageLeadsTable;
