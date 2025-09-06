import React from 'react'
import Button from '../button/Button'
import cancel from '../../assets/icons/cancel-icon.webp'
import upload from '../../assets/icons/upload-icon.webp';
import { BsCheck2Circle } from 'react-icons/bs';
import MissingEntriesTable from '../table/MissingEntriesTable';
import { MdOutlineCancel } from 'react-icons/md';
import TextArea from '../text-area/TextArea';



const RejectLeadsApprovalModal = ({setRejectAwaitingApproval}) => {
  return (
    
   <div className='flex flex-col justify-center items-center gap-12 w-[85%] lg:w-[563px] xl:h-[480px] py-5 px-23 rounded-3xl bg-white'>
        <div className='gap-2 flex flex-col justify-center items-center text-center'>
            <img width={33.33} height={33.33} src={cancel} alt="Cancel Icon" />
            <h1 className='text-light-text font-medium font-outfit leading-[30.5px] text-[1.5rem]'>Reject Leads Approval</h1>
            <p className='font-outfit font-normal text-[.875rem] text-light-text-two'>Once rejected, lead will be returned for rework.</p>
        </div>
        

        <TextArea
            label="Feedback Note"
            type="text"
            name="feedbackNote"
            // value={formData.userName}
            // onChange={handleChange}
            placeholder="Add reason for rejecting approval here"
            // error={errors.userName}
            required
            labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

            textareaClassName='border border-gray-border-two text-[.875rem] text-general-text leading-[20.16px] font-normal rounded-2xl h-[112px] p-4 w-full bg-white outline-none placeholder:text-[.875rem]'
        />
                    
        <div className='w-full gap-6 flex flex-col sm:flex-row justify-start sm:justify-between items-start sm:items-center'>
            <Button onClick={() => setRejectAwaitingApproval(false)} className='bg-white w-full lg:w-[171.5px] h-[56px] flex justify-center items-center text-primary font-medium font-outfit text-[.75rem] border border-gray-border-two rounded-2xl cursor-pointer'>Go Back</Button>
            <Button className='bg-red-text w-full lg:w-[171.5px] h-[56px] flex justify-center items-center gap-2 text-red-status font-medium font-outfit text-[.75rem] rounded-2xl cursor-pointer'>
                <MdOutlineCancel size={18}/>
                <p>Yes, Reject</p>
            </Button>
        </div>
        
   </div>
  )
}

export default RejectLeadsApprovalModal