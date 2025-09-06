import React, { useState } from "react";
import PaginationTwo from "../pagination/PaginationTwo";
import { MdKeyboardDoubleArrowUp } from "react-icons/md";
import { AnimatePresence, motion } from "framer-motion";
// import AwaitLeadsModal from "../modals/AwaitLeadsModal";
import emptyIcon from "../../assets/icons/empty-file-icon.webp";
import { reportData } from "../../constants/reportsData";
import CheckBox from "../checkbox/CheckBox";
import LeadDetailsHistoryModal from "../modals/LeadDetailsHistoryModal";

const ReportsTable = ({reportDetails, setReportDetails}) => {
  const [currentId, setCurrentId] = useState("");
  const [isVisible, setIsVisible] = useState(false);
  const [all, setAll] = useState(false);

  return (
    <div className="w-full flex flex-col gap-2">
      <div className="overflow-x-auto w-full">
        {reportData.length === 0 ? (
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
                <th className="flex gap-[10.8px] justify-center items-center h-[66px] text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">                                
                    <CheckBox className={`w-5 h-5 flex justify-center items-center rounded-[5px] border transition-all ${all ? 'bg-primary border-primary' : "bg-white border-gray-border-seven"}`}  checked={all} setChecked={setAll} />
                    SN
                </th>
                <th className='text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]'>Lead Type</th>
                <th className='text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]'>Company Name</th>
                <th className='text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]'>Onboarding Date</th>
                <th className='text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]'>Current Status</th>
                <th className='text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]'>Assign RM</th>
                <th className='text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]'>Task Stage</th>
                <th className='text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]'>Approval Date</th>
                <th className='text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]'>Actions</th>
              </tr>
            </thead>
            <tbody>
              {reportData.map((lead, index) => (
                <tr
                  key={lead.id || index}
                  className="border-b border-table-border font-outfit text-table-data text-left text-[.75rem] leading-[18px] h-[66px]"
                >
                  <td className="py-2 px-4 flex justify-center items-center gap-[10.8px]">
                    <CheckBox className={`w-5 h-5 flex justify-center items-center rounded-[5px] border transition-all ${all ? 'bg-primary border-primary' : "bg-white border-gray-border-seven"}`}  checked={all} setChecked={setAll} />
                    {lead.id + "."}
                  </td>
                  <td className="py-2 px-4 w-[123px]">{lead.leadType}</td>
                  <td className="py-2 px-2 uppercase w-[186px]">
                    <p className="w-[147px]">
                      {lead.companyName.length > 34
                        ? lead.companyName.substring(0, 34) + "..."
                        : lead.companyName}
                    </p>
                  </td>
                  <td className="py-2 px-2 w-[149px]">{lead.onBoardingDate}</td>
                  <td className="py-2 px-2 flex justify-center items-center h-[66px]">
                    <p
                      className={`py-2 px-2 flex justify-center items-center gap-2 ${
                        lead.currentStatus === "Approved"
                          ? "bg-green-two text-good"
                          : lead.currentStatus === "In progress"
                          ? "bg-orange-background text-orange"
                          : "bg-red-status text-red-text"
                      } rounded-2xl w-[99px] text-[.75rem] leading-[18px] h-[26px] text-left`}
                    >
                      <span
                        className={`${
                          lead.currentStatus === "Approved"
                            ? "bg-good"
                            : lead.currentStatus === "In progress"
                            ? "bg-pending-text"
                            : "bg-red-text"
                        } w-2 h-2 rounded-3xl`}
                      ></span>
                      {lead.currentStatus}
                    </p>
                  </td>
                  <td className="py-2 px-2 w-[149px]">{lead.assignedRM}</td>
                  <td className="py-2 px-2 w-[149px]">{lead.taskStage}</td>
                  <td className="py-2 px-2 w-[149px]">{lead.approvalDate}</td>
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
                        <LeadDetailsHistoryModal reportDetails={reportDetails} setReportDetails={setReportDetails} />
                      </motion.div>
                    </AnimatePresence>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <PaginationTwo />
    </div>
  );
};

export default ReportsTable;
