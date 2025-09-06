import * as motion from "motion/react-client";
import LeadsAssignedSuccessfully from "./LeadsAssignedSuccessfully";

const PendingAssignLeadsModal = ({
  setLeadsPendingModal,
  viewRef,
  setOpen,
  open,
}) => {
  return (
    <div
      ref={viewRef}
      className="w-[224px] py-6 px-3 h-[104px] bg-white shadow-[0px_4px_8px_0px_rgba(0,0,0,0.04)] rounded-3xl border border-button-border-ash transition-all absolute right-[2%] z-30 mt-3 flex flex-col justify-center items-center gap-3"
    >
      <motion.button
        onClick={() => {
          setLeadsPendingModal(true);
          setOpen(!open);
        }}
        className="duration-200 hover:bg-modal-hover w-full rounded-xl h-[50px] p-4 flex justify-between items-center gap-3 cursor-pointer"
        whileTap={{ y: 1 }}
      >
        <p className="font-outfit font-normal text-[.875rem] leading-[17.64px] text-light-text">
          Assign
        </p>
      </motion.button>

      
    </div>
  );
};

export default PendingAssignLeadsModal;

