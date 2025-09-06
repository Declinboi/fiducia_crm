import React, { useRef, useState } from "react";
import { MdKeyboardDoubleArrowUp, MdOutlineCancel } from "react-icons/md";
import { AnimatePresence, motion } from "framer-motion";
import AwaitLeadsModal from "../modals/AwaitLeadsModal";
import emptyIcon from "../../assets/icons/empty-file-icon.webp";
import Pagination from "../pagination/Pagination";
import { bucketList, LegalbucketList } from "../../constants/bucketLists";
import { PiChecks } from "react-icons/pi";
import { RiErrorWarningLine } from "react-icons/ri";
import ViewLeadDetailsModal from "../modals/ViewLeadDetailsModal";
import { useEffect } from "react";

const LegalBucketListTable = ({ setBucketListModal }) => {
  const [currentId, setCurrentId] = useState("");
  const [isVisible, setIsVisible] = useState(false);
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
    <div className="w-full">
      <div className="overflow-x-auto w-full">
        {bucketList.length === 0 ? (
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
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">
                  SN
                </th>
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">
                  Lead ID
                </th>
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">
                  Lead Type
                </th>
                <th className="text-table-header font-outfit font-medium text-[.875rem] text-left pl-2">
                  Customer Name
                </th>

                <th className="text-table-header font-outfit text-left pl-2 font-medium text-[.875rem]">
                  Lead Source
                </th>
                <th className="text-table-header font-outfit leading-[14.2px] font-medium text-[.875rem] transform -translate-x-4 ">
                  Docs Status
                </th>
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">
                  Assigned Date
                </th>
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem] ">
                  Lead Priority
                </th>
                <th className="text-table-header font-outfit leading-[16.2px] font-medium text-[.875rem]">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {LegalbucketList.map((lead, index) => (
                <tr
                  key={lead.id || index}
                  className="border-b border-table-border font-outfit text-table-data text-left font-normal text-[.75rem] leading-[18px] h-[66px]"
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
                  <td className="py-2 px-4">{lead.assignInputter}</td>
                  <td className="py-2 px-2 flex justify-center items-center h-[66px] w-[148.5px]">
                    <div
                      className={`flex items-center justify-center gap-2 px-3 py-1 rounded-2xl text-xs font-semibold w-fit mx-auto
      ${
        lead.authStatus === "Complete"
          ? "bg-[#D3F7EC] text-[#12B76A]"
          : lead.authStatus === "Pending Docs"
          ? "bg-[#FEE4E2] text-[#F04438]"
          : lead.authStatus === "In Review"
          ? "bg-[#FEF0C7] text-[#DC6803]"
          : ""
      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full
        ${
          lead.authStatus === "Complete"
            ? "bg-[#12B76A]"
            : lead.authStatus === "Pending Docs"
            ? "bg-[#F04438]"
            : lead.authStatus === "In Review"
            ? "bg-[#DC6803]"
            : ""
        }`}
                      ></span>
                      {lead.authStatus}
                    </div>
                  </td>
                  {/* <td className="py-2 px-4">{lead.docsStatus}</td> */}
                  <td className="py-2 px-4">{lead.assignDate}</td>
                  <td className="py-2 px-4">{lead.leadPriority}</td>
                  <td className="px-2 py-4 relative">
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
                        <ViewLeadDetailsModal
                          open={open}
                          setOpen={setOpen}
                          viewRef={viewRef}
                          setBucketListModal={setBucketListModal}
                        />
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

export default LegalBucketListTable;
