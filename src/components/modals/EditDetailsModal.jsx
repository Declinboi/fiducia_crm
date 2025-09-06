import * as motion from "motion/react-client";
import { useState } from "react";
import UpdateLeadPendingReworkModal from "./UpdateLeadPendingReworkModal";
import { AnimatePresence } from "motion/react";

const EditDetailsModal = ({ viewRef, setOpen, open }) => {
  const [leadRework, setLeadRework] = useState(false);

  return (
    <div
      ref={viewRef}
      className="w-[224px] py-6 px-3 h-[84px] bg-white shadow-[0px_4px_8px_0px_rgba(0,0,0,0.04)] rounded-3xl border border-button-border-ash transition-all absolute right-[2%] z-30 mt-1 flex flex-col justify-center items-center gap-3"
    >
      <motion.button
        onClick={() => {
          setLeadRework(true);
          // setOpen(!open)
        }}
        className="duration-200 hover:bg-modal-hover w-full rounded-xl h-[50px] p-4 flex justify-between items-center gap-3 cursor-pointer"
        whileTap={{ y: 1 }}
      >
        <p className="font-outfit font-normal text-[.875rem] leading-[17.64px] text-light-text">
          Edit details
        </p>
      </motion.button>
      <AnimatePresence>
        {leadRework && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed top-0 left-0 w-full h-full flex justify-center items-center z-50 bg-black/50 overflow-y-scroll"
          >
            <UpdateLeadPendingReworkModal setLeadRework={setLeadRework} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default EditDetailsModal;



