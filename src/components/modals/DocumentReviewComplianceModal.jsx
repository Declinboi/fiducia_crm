import * as motion from "motion/react-client";

const DocumentReviewComplianceModal = ({docCompliance, setDocCompliance}) => {
  return (
    <div className='w-[200px] py-6 px-3 h-[144px] bg-white shadow-[0px_4px_8px_0px_rgba(0,0,0,0.04)] rounded-3xl border border-button-border-ash transition-all absolute right-[2%] z-50 mt-3 flex flex-col justify-center items-center gap-3'>
        <motion.button className='duration-200 hover:bg-modal-hover w-full rounded-xl h-[50px] p-4 flex justify-between items-center gap-3 cursor-pointer' onClick={() => setDocCompliance(true)} whileTap={{ y: 1 }}>
            <p className='font-outfit font-normal text-[.875rem] leading-[17.64px] text-light-text'>View details</p>
        </motion.button>

        <div className='duration-200 hover:bg-modal-hover w-full rounded-xl h-[50px] p-4 flex justify-between items-center gap-3 cursor-pointer'>
            <p className='font-outfit font-normal text-[.875rem] leading-[17.64px] text-light-text'>Add comment</p>
        </div>
    </div>
  )
}

export default DocumentReviewComplianceModal