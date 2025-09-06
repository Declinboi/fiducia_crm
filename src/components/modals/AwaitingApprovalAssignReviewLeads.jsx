import React, { useState } from "react";
import * as motion from "motion/react-client";
import cancel from "../../assets/icons/cancel-icon.webp";
import { BsCheck2Circle } from "react-icons/bs";
import Button from "../button/Button";
// import LeadPendingAssignReviewLeadsTable from '../table/LeadPendingAssignReviewLeadsTable';
import { IoIosArrowForward } from "react-icons/io";
import CreateLeadModalLayout from "./create-leads-modal/CreateLeadModalLayout";
import AwaitingApprovalAssignReviewLeadsTable from "../table/AwaitingApprovalAssignReviewLeadsTable";
import { MdOutlineCancel } from "react-icons/md";
import AwaitingApprovalAssignReviewTable from "../table/AwaitingApprovalAssignReviewTable";
import LeadApprovedSuccessfully from "./LeadApprovedSuccessfully";
import RejectLeadsApprovalModal from "./RejectLeadsApprovalModal";
import { AnimatePresence } from "motion/react";

const AwaitingApprovalAssignReviewLeads = ({ setIsBulkLead }) => {
  // const [isChange, setIsChange] = useState(false);
  const [selectInputter, setSelectInputter] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);

  return (
    <CreateLeadModalLayout>
      <div className="flex justify-between items-center w-full">
        <h1 className="text-[1.5rem] font-medium text-light-text leading-[30.24px] font-outfit">
          Assign & Review Leads
        </h1>
        <div className="flex flex-col md:flex-row justify-start md:justify-center items-start md:items-center gap-4">
          {/* <div className='relative w-full'>
                    <motion.button
                        className='w-full'
                        onClick={() => setIsChange(!isChange)}
                        whileTap={{ y: 1 }}
                    >
                        
                    </motion.button>
                    <AnimatePresence initial={false}>
                        {isChange ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0 }}
                                key="box"
                            >
                            <ChangeStatusModal deleteModal={deleteModal} setDeleteModal={setDeleteModal} />
                            </motion.div>
                        ) : null}
                    </AnimatePresence>
                </div> */}

          <Button
            onClick={() => setIsBulkLead(false)}
            className="w-[119px] h-[54px] py-[15px] px-[24px] rounded-2xl bg-white border-gray-nine flex justify-center items-center gap-3 font-outfit cursor-pointer"
          >
            <img width={24} height={24} src={cancel} alt="Cancel Icon" />
            <p className="text-[.75rem] font-medium leading-[17.64px] text-light-text">
              Close
            </p>
          </Button>
        </div>
      </div>
      <div className="w-full flex flex-col lg:flex-row justify-between items-start gap-10 h-full">
        <div className="w-full bg-white rounded-3xl h-full xl:h-[706px] px-5 py-4 flex flex-col justify-start items-start gap-8">
          <div className="w-full flex flex-col justify-center items-start gap-2">
            <div className="w-full flex justify-start items-center">
              <h1 className="text-gray-ten w-[30%] xl:w-[13%] leading-6 font-outfit font-semibold text-[1rem]">
                Selected leads
              </h1>
              <div className="w-full h-[1px] bg-button-border-ash"></div>
            </div>
            <p className="text-[.875rem] text-light-text-two font-normal font-outfit leading-[18.2px]">
              Review selected leads before changing status
            </p>
          </div>
          <AwaitingApprovalAssignReviewTable />
          <div className="flex justify-end items-end w-full pt-5 border-t border-button-border-ash gap-4">
            <Button
              onClick={() => setShowRejectModal(true)}
              className="bg-red-text h-[54px] rounded-2xl py-[15px] px-[54px] text-white font-normal text-[.875rem] leading-[17.64px] flex justify-center items-center gap-2"
            >
              <MdOutlineCancel size={22} />
              <p>Bulk Decline</p>
            </Button>
            <AnimatePresence>
              {showRejectModal && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="fixed top-0 left-0 w-full h-full flex justify-center items-center z-50 bg-black/50"
                >
                  <RejectLeadsApprovalModal
                    setRejectAwaitingApproval={setShowRejectModal}
                  />
                </motion.div>
              )}
            </AnimatePresence>
            <Button
              onClick={() => setShowModal(true)}
              className="bg-good h-[54px] rounded-2xl py-[15px] px-[54px] text-white font-normal text-[.875rem] leading-[17.64px] flex justify-center items-center gap-2"
            >
              <p>Bulk Approve</p>
              <IoIosArrowForward size={22} />
            </Button>
            <AnimatePresence>
              {showModal && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="fixed top-0 left-0 w-full h-full flex justify-center items-center z-50 bg-black/50"
                >
                  <LeadApprovedSuccessfully setShowModal={setShowModal} />
                </motion.div>
              )}
            </AnimatePresence>{" "}
          </div>
        </div>
      </div>
    </CreateLeadModalLayout>
  );
};

export default AwaitingApprovalAssignReviewLeads;
