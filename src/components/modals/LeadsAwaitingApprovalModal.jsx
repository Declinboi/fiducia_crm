import * as motion from "motion/react-client";
import { IoIosArrowForward } from "react-icons/io";
import RejectLeadsApprovalModal from "./RejectLeadsApprovalModal";
import { useState } from "react";
import { AnimatePresence } from "motion/react";
import LeadApprovedSuccessfully from "./LeadApprovedSuccessfully";

const LeadsAwaitingApprovalModal = ({
  setLeadsPendingModal,
  viewRef,
  setRejectAwaitingApproval,
}) => {
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [showModal, setShowModal] = useState(false);

  return (
    <div
      ref={viewRef}
      className="w-[269px] py-6 px-3 h-[140px] bg-white shadow-[0px_4px_8px_0px_rgba(0,0,0,0.04)] rounded-3xl border border-button-border-ash transition-all absolute right-[10%] z-30 mt-[40px] flex flex-col justify-center items-center gap-3"
    >
      <motion.button
        onClick={() => {
          setLeadsPendingModal(true);
          setShowModal(true);
          // setOpen(!open)
        }}
        className="duration-200 border-[.75px] border-good bg-green-bg-two text-good w-full rounded-2xl h-[50px] px-4 py-3 flex justify-between items-center gap-3 cursor-pointer"
        whileTap={{ y: 1 }}
      >
        <p className="font-outfit font-normal text-[.875rem] leading-[17.64px]">
          Approve Lead
        </p>
        <IoIosArrowForward size={16} />
      </motion.button>
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed top-0 left-0 w-full h-full flex justify-center items-center z-50 bg-black/50"
          >
            <LeadApprovedSuccessfully setShowModal={setShowModal}/>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setShowRejectModal(true)}
        className="duration-200 border-[.75px] border-red-text bg-red-status text-red-text w-full rounded-2xl h-[50px] px-4 py-3 flex justify-between items-center gap-3 cursor-pointer"
        whileTap={{ y: 1 }}
      >
        <p className="font-outfit font-normal text-[.875rem] leading-[17.64px]">
          Reject Lead
        </p>
        <IoIosArrowForward size={16} />
      </motion.button>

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

      {/* <motion.button onClick={() => {
          setRejectAwaitingApproval(true) 
          <RejectLeadsApprovalModal/>
          // setOpen(!open)
        }} className='duration-200 border-[.75px] border-red-text bg-red-status text-red-text w-full rounded-2xl h-[50px] px-4 py-3 flex justify-between items-center gap-3 cursor-pointer' whileTap={{ y: 1 }}>
            <p className='font-outfit font-normal text-[.875rem] leading-[17.64px]'>Reject Lead</p>
            <IoIosArrowForward size={16}/>
        </motion.button> */}
    </div>
  );
};

export default LeadsAwaitingApprovalModal;
