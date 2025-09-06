import React, { useEffect, useState } from "react";
import PaginationThree from "../pagination/PaginationThree";
import * as motion from "motion/react-client";
import emptyIcon from "../../assets/icons/empty-file-icon.webp";
import { assignReviewPendingLeads } from "../../constants/assignReviewPendingLeads";
import SelectField from "../select-field/SelectField";
import SelectInputter from "../modals/SelectInputter";
import { AnimatePresence } from "motion/react";
import ReviewelectionTwo from "../modals/ReviewelectionTwo";
import { MdKeyboardDoubleArrowUp } from "react-icons/md";
import { useRef } from "react";
import LeadsAwaitingApprovalModal from "../modals/LeadsAwaitingApprovalModal";

const AwaitingApprovalAssignReviewLeadsTable = ({
  selectInputter,
  setSelectInputter,
  setIsBulkStatus,
  bulkSelect
}) => {
  const [currentId, setCurrentId] = useState("");
  const [text, setText] = useState("Select Inputter");

  // const [currentId, setCurrentId] = useState("");
  const [isVisible, setIsVisible] = useState(false);
  const [visibleModalId, setVisibleModalId] = useState(null);
  const [leadsPendingModalId, setLeadsPendingModal] = useState(false);
  const [rejectAwaitingApproval, setRejectAwaitingApproval] = useState(false);

  const [open, setOpen] = useState(false);
  const viewRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (viewRef.current && !viewRef.current.contains(event.target)) {
        setIsVisible(false);
      }
    }
    if (isVisible) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  return (
    <div className="w-full flex flex-col gap-6">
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
              {bulkSelect && (
                  <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem] text-center">
                    <input type="checkbox" className="w-4 h-4" />
                  </th>
                )}
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">
                  SN
                </th>
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">
                  Lead ID
                </th>
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem] text-left">
                  Customer Name
                </th>
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">
                  Lead Type
                </th>
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">
                  Submitted Date
                </th>
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">
                  Lead Priority
                </th>
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {assignReviewPendingLeads.map((lead, index) => (
                <tr
                  key={lead.id || index}
                  className="border-b border-table-border font-outfit text-table-data text-center font-medium text-[.75rem] leading-[18px] h-[66px]"
                >
                  {bulkSelect && (
                    <td className="text-center px-4">
                      <input type="checkbox" className="w-4 h-4" />
                    </td>
                  )}
                  <td className="py-2 px-4">{lead.id + "."}</td>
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

                  <td className="px-2 py-4 relative">
                    <motion.button
                      className="bg-gray-sixteen cursor-pointer w-[24px] h-[24px] rounded-[9px] flex justify-center items-center ml-16"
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
                        <LeadsAwaitingApprovalModal
                          setLeadsPendingModal={setLeadsPendingModal}
                          viewRef={viewRef}
                          setRejectAwaitingApproval={setRejectAwaitingApproval}
                        />
                      </motion.div>
                    </AnimatePresence>
                  )}

                  {/* <td className="px-2 py-4 relative ">
                    <motion.button
                      className="bg-gray-sixteen cursor-pointer w-[24px] h-[24px] rounded-[9px] flex justify-center items-center ml-16"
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

                  {currentId === lead.id && selectInputter && (
                    <AnimatePresence initial={false}>
                      {selectInputter ? (
                        <motion.div
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0 }}
                          key="box"
                        >
                          <LeadsAwaitingApprovalModal setLeadsPendingModal={setLeadsPendingModal} viewRef={viewRef} setRejectAwaitingApproval={setRejectAwaitingApproval}/>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  )} */}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <div className="w-full flex flex-col justify-between items-center gap-3">
        <ReviewelectionTwo setIsBulkStatus={setIsBulkStatus} />
        <PaginationThree />
      </div>
    </div>
  );
};

export default AwaitingApprovalAssignReviewLeadsTable;
