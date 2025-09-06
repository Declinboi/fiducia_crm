import { useState } from "react"
import { HiMiniXMark } from "react-icons/hi2"
import { IoIosArrowForward, IoIosArrowUp } from "react-icons/io";
import doe from '../../assets/doe.webp';
import Button from "../button/Button";
import CheckBox from "../checkbox/CheckBox";
import { PiEye } from "react-icons/pi";
import Input from "../input/Input";
import TextArea from "../text-area/TextArea";
import { MdOutlineCancel } from "react-icons/md";

const DocumentReviewValidationDetailsModal = ({newLead, setNewLead, docValidation, setDocValidation, showDocPreview, setShowDocPreview}) => {

    const [isLeadClicked, setIsLeadClicked] = useState(false);
    const [submittedDocument, setSubmittedDocument] = useState(false);

    const details = [
        {
            id: 1,
            name: 'Lead ID',
            desc: '40521'
        },
        {
            id: 2,
            name: 'Customer Name',
            desc: 'FIDUCIA DIGITAL REGISTRY SOLUTIONS LIMITED'
        },
        {
            id: 3,
            name: 'Lead Type',
            desc: 'Supplier'
        },
        {
            id: 4,
            name: 'Lead Priority',
            desc: 'High'
        },
        {
            id: 5,
            name: 'Lead Source',
            desc: 'John Doe (Sales)'
        },
        {
            id: 6,
            name: 'Assigned Date',
            desc: '2025-02-06'
        },
    ]

    const [approve, setApprove] = useState(false);
    const [decline, setDecline] = useState(false);
  
  return (
    <div className='w-[85%] xl:w-[563px] bg-white py-6 rounded-2xl flex flex-col justify-start items-end'>
        <div className={`flex flex-col justify-start items-end gap-6 w-full px-6 ${isLeadClicked && submittedDocument ? 'max-h-[688px] overflow-auto' : 'h-full'}`}>
            <div className="flex flex-col justify-center items-center w-full gap-4">
                <div className='flex justify-between items-center w-full gap-3'>
                    <h1 className='font-outfit font-medium leading-9 text-[1.5rem] text-light-text'>Document Details</h1>
                    <div onClick={() => setDocValidation(false)} className='cursor-pointer w-8 h-8 rounded-xl bg-gray-background-two flex justify-center items-center'>
                        <HiMiniXMark className='text-black text-[1.125rem]'/>
                    </div>
                </div>
                <div className="w-full h-[1px] rounded-3xl bg-gray-border-two"></div>
            </div>
            <div className={`w-full transition-all flex flex-col justify-start items-start gap-8`}>
                <div onClick={() => setIsLeadClicked(prev => !prev)} className="py-2 transition-all cursor-pointer flex justify-center items-center gap-3">
                    <h2 className="text-light-text font-outfit font-medium leading-6 text-[1rem]">Lead Details</h2>
                    <IoIosArrowUp className={`text-[1.25rem] text-primary duration-200 ${isLeadClicked ? 'rotate-180' : '-rotate-0'}`} />
                </div>
                <div className={`transition-all ${isLeadClicked ? 'h-full opacity-100' : 'h-0 opacity-0'} w-full flex flex-col justify-start items-start gap-6`}>
                    {
                        details.map((detail) => (
                            <div key={detail.id} className="w-full flex flex-col lg:flex-row gap-3 justify-start lg:justify-between items-start lg:items-center">
                                <p className="text-light-text-two font-outfit font-normal leading-[21px] text-[.875rem]">{detail.name}</p>
                                <p className="font-outfit font-medium leading-[21px] text-[.875rem] text-light-text">{detail.desc}</p>
                            </div>
                        ))
                    }
                </div>
            </div>

            <div className="w-full rounded-3xl h-[1px] bg-gray-border-two"></div>

            <div className={`w-full transition-all flex flex-col justify-start items-start gap-8`}>
                <div onClick={() => setSubmittedDocument(prev => !prev)} className="transition-all cursor-pointer flex justify-center items-center gap-3 py-2">
                    <h2 className="text-light-text font-outfit font-medium leading-6 text-[1rem]">Submitted Documents</h2>
                    <IoIosArrowUp className={`text-[1.25rem] text-primary duration-200 ${submittedDocument ? 'rotate-180' : '-rotate-0'}`} />
                </div>
                
                <div className={`transition-all ${submittedDocument ? 'h-full opacity-100' : 'h-0 opacity-0'} w-full flex flex-col justify-start items-start gap-[21px]`}>
                    <div className="flex flex-col md:flex-row justify-start md:justify-between items-start md:items-center gap-4">
                        <div className="w-full gap-3 sm:w-[300px] p-6 rounded-2xl h-[56px] bg-gray-background-two border-gray-border-two flex justify-between items-center">
                            <p className="text-light-text font-outfit font-normal text-[.75rem] leading-[15.6px]">Bank Statement.PDF</p>
                            <PiEye onClick={() => {
                                    setShowDocPreview(true)
                                    // setDocValidation(false)
                                }} className="text-label text-[1.5rem] cursor-pointer" />
                        </div>
                        <div className="flex justify-center items-center gap-4">
                            <div className='flex justify-start items-center gap-2'>
                                <CheckBox className={`w-6 h-6 flex justify-center items-center rounded-[5px] border-2 transition-all ${approve ? 'bg-good border-good' : "bg-gray-background-two border-gray-border-two"}`}  checked={approve} setChecked={setApprove} />
                                <p className='text-remember-me leading-[17.64px] text-[.875rem] font-normal'>Approve</p>
                            </div>
                            <div className='flex justify-start items-center gap-2'>
                                <CheckBox className={`w-6 h-6 flex justify-center items-center rounded-[5px] border-2 transition-all ${decline ? 'bg-good border-good' : "bg-gray-background-two border-gray-border-two"}`}  checked={decline} setChecked={setDecline} />
                                <p className='text-remember-me leading-[17.64px] text-[.875rem] font-normal'>Decline</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row justify-start md:justify-between items-start md:items-center gap-4">
                        <div className="w-full gap-3 sm:w-[300px] p-6 rounded-2xl h-[56px] bg-gray-background-two border-gray-border-two flex justify-between items-center">
                            <p className="text-light-text font-outfit font-normal text-[.75rem] leading-[15.6px]">CAC Certificate.PDF</p>
                            <PiEye onClick={() => {
                                    setShowDocPreview(true)
                                    // setDocValidation(false)
                                }} className="text-label text-[1.5rem] cursor-pointer" />
                        </div>
                        <div className="flex justify-center items-center gap-4">
                            <div className='flex justify-start items-center gap-2'>
                                <CheckBox className={`w-6 h-6 flex justify-center items-center rounded-[5px] border-2 transition-all ${approve ? 'bg-good border-good' : "bg-gray-background-two border-gray-border-two"}`}  checked={approve} setChecked={setApprove} />
                                <p className='text-remember-me leading-[17.64px] text-[.875rem] font-normal'>Approve</p>
                            </div>
                            <div className='flex justify-start items-center gap-2'>
                                <CheckBox className={`w-6 h-6 flex justify-center items-center rounded-[5px] border-2 transition-all ${decline ? 'bg-good border-good' : "bg-gray-background-two border-gray-border-two"}`}  checked={decline} setChecked={setDecline} />
                                <p className='text-remember-me leading-[17.64px] text-[.875rem] font-normal'>Decline</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row justify-start md:justify-between items-start md:items-center gap-4">
                        <div className="w-full gap-3 sm:w-[300px] p-6 rounded-2xl h-[56px] bg-gray-background-two border-gray-border-two flex justify-between items-center">
                            <p className="text-light-text font-outfit font-normal text-[.75rem] leading-[15.6px]">National ID.PNG</p>
                            <PiEye onClick={() => {
                                    setShowDocPreview(true)
                                    // setDocValidation(false)
                                }} className="text-label text-[1.5rem] cursor-pointer" />
                        </div>
                        <div className="flex justify-center items-center gap-4">
                            <div className='flex justify-start items-center gap-2'>
                                <CheckBox className={`w-6 h-6 flex justify-center items-center rounded-[5px] border-2 transition-all ${approve ? 'bg-good border-good' : "bg-gray-background-two border-gray-border-two"}`}  checked={approve} setChecked={setApprove} />
                                <p className='text-remember-me leading-[17.64px] text-[.875rem] font-normal'>Approve</p>
                            </div>
                            <div className='flex justify-start items-center gap-2'>
                                <CheckBox className={`w-6 h-6 flex justify-center items-center rounded-[5px] border-2 transition-all ${decline ? 'bg-good border-good' : "bg-gray-background-two border-gray-border-two"}`}  checked={decline} setChecked={setDecline} />
                                <p className='text-remember-me leading-[17.64px] text-[.875rem] font-normal'>Decline</p>
                            </div>
                        </div>
                    </div>

                    <TextArea
                        label="Comments"
                        type="text"
                        name="comments"
                        // value={formData.userName}
                        // onChange={handleChange}
                        placeholder="Enter comment"
                        // error={errors.userName}
                        required
                        labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                        textareaClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-2xl h-[112px] p-4 w-full xl:w-[300px] bg-white outline-none placeholder:text-[.875rem]'
                    />
                </div>
            </div>
            <div className="w-full rounded-3xl h-[1px] bg-gray-border-two"></div>
        </div>
        <div className="flex justify-center items-center gap-6 mx-6 pt-4">
            <Button className="bg-red-status text-red-text h-[56px] w-[172px] py-2 px-1.5 flex justify-center items-center gap-2.5 rounded-2xl font-outfit font-medium text-[.875rem]">
                <MdOutlineCancel size={24}/>
                <p>Return for Rework</p>
            </Button>
            <Button className="text-white bg-primary h-[56px] w-[172px] py-2 px-1.5 flex justify-center items-center gap-2.5 rounded-2xl">Confirm Approval <IoIosArrowForward/></Button>
        </div>
    </div>
  )
}

export default DocumentReviewValidationDetailsModal