import * as motion from "motion/react-client";
import { useLocation } from 'react-router-dom';

const LeadDetailsHistoryModal = ({leadHistoryDetails, setLeadHistoryDetails, reportDetails, setReportDetails}) => {
    // const [isAssignLead, setIsAssignLead] = useState(false);
    // isInvalidEntries={isInvalidEntries} setIsInvalidEntries={setIsInvalidEntries}
    const path = useLocation();

  return (
    <>
      {
        path.pathname === '/dashboard/manage-reports' ? (
          <div className='w-[240px] py-6 px-4.5 h-[104px] bg-white shadow-[0px_4px_8px_0px_rgba(0,0,0,0.04)] rounded-3xl border border-button-border-ash transition-all absolute right-[2%] z-50 mt-5 flex flex-col justify-center items-center gap-3'>
              <motion.button className='bg-modal-hover w-full rounded-xl h-[50px] p-4 flex justify-between items-center gap-3 cursor-pointer' onClick={() => setReportDetails(true)} whileTap={{ y: 1 }}>
                <p className='font-outfit font-normal text-[.875rem] leading-[17.64px] text-light-text'>View details</p>
              </motion.button>
          </div>
        ) : (
          <div className='w-[240px] py-6 px-4.5 h-[104px] bg-white shadow-[0px_4px_8px_0px_rgba(0,0,0,0.04)] rounded-3xl border border-button-border-ash transition-all absolute right-[2%] z-50 mt-5 flex flex-col justify-center items-center gap-3'>
              <motion.button className='bg-modal-hover w-full rounded-xl h-[50px] p-4 flex justify-between items-center gap-3 cursor-pointer' onClick={() => setLeadHistoryDetails(true)} whileTap={{ y: 1 }}>
                <p className='font-outfit font-normal text-[.875rem] leading-[17.64px] text-light-text'>View details</p>
              </motion.button>
          </div>
        )
      }
    </>
  )
}

export default LeadDetailsHistoryModal