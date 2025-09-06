import { useState } from "react"
import { HiMiniXMark } from "react-icons/hi2"
import { IoIosArrowForward, IoIosArrowUp } from "react-icons/io";
import { leadDetailsHistory } from "../../constants/leadDetailsHistoryTable";
import doe from '../../assets/doe.webp';
import Button from "../button/Button";

const LeadsHistoryDetailsReportModal = ({newLead, setNewLead, reportDetails, setReportDetails}) => {

    const [isLeadClicked, setIsLeadClicked] = useState(false);
    const [isWorkHistory, setIsWorkHistory] = useState(false);

    const details = [
        {
            id: 1,
            name: 'Lead ID',
            desc: '40521'
        },
        {
            id: 2,
            name: 'Company Name',
            desc: 'FIDUCIA DIGITAL REGISTRY SOLUTIONS LIMITED'
        },
        {
            id: 3,
            name: 'Onboarding Date',
            desc: '2025-02-06'
        },
        {
            id: 4,
            name: 'Approval Date',
            desc: '2025-03-09'
        },
        {
            id: 5,
            name: 'Lead Type',
            desc: 'Supplier'
        },
        {
            id: 6,
            name: 'Assigned RM',
            desc: 'Julius Ugwo'
        },
        {
            id: 7,
            name: 'Task stage',
            desc: 'Compliance'
        },

    ]
  
  return (
    <div className='w-[85%] xl:w-[563px] bg-white px-6 py-6 rounded-2xl flex flex-col justify-end items-end gap-6'>
        <div className={`flex flex-col justify-start items-end gap-6 w-full ${isLeadClicked && isWorkHistory ? 'max-h-[688px] overflow-auto' : 'h-full'}`}>
            <div className="flex flex-col justify-center items-center w-full gap-4">
                <div className='flex justify-between items-center w-full gap-3'>
                    <div className="flex justify-center items-center gap-4">
                        <h1 className='font-outfit font-medium leading-9 text-[1.5rem] text-light-text'>Lead History</h1>
                        <div className="bg-pending-status text-orange h-[26px] rounded-2xl p-2 flex justify-center items-center gap-2">
                            <div className="bg-orange w-2 h-2 rounded-3xl"></div>
                            <p>In progress</p>
                        </div>
                    </div>
                    <div onClick={() => setReportDetails(false)} className='cursor-pointer w-8 h-8 rounded-xl bg-gray-background-two flex justify-center items-center'>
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
                <div onClick={() => setIsWorkHistory(prev => !prev)} className="transition-all cursor-pointer flex justify-center items-center gap-3 py-2">
                    <h2 className="text-light-text font-outfit font-medium leading-6 text-[1rem]">Workflow Approval History</h2>
                    <IoIosArrowUp className={`text-[1.25rem] text-primary duration-200 ${isWorkHistory ? 'rotate-180' : '-rotate-0'}`} />
                </div>
                
                <div className={`transition-all ${isWorkHistory ? 'h-full opacity-100' : 'h-0 opacity-0'} w-full flex flex-col justify-start items-start gap-3`}>
                    <div className={`w-full flex flex-col justify-start items-start gap-3 pb-3`}>
                        <div className="w-full flex flex-col justify-start items-start">
                            <div className="w-[126px] pr-4 gap-2 flex justify-center items-5enter h-[24px] rounded-2xl bg-green-two">
                                <span className="flex justify-center items-center w-6 h-6 rounded-3xl bg-good text-white text-[.75rem] font-normal leading-4.5">1</span>
                                <p className="text-light-text font-normal font-outfit text-[.75rem] leading-4.5">Onboarded by</p>
                            </div>
                            <div className="px-5 w-full flex justify-start lg:justify-between items-start lg:items-center gap-3">
                                <div className="flex justify-center items-center gap-2">
                                    <img className="w-8 h-8 rounded-3xl" src={doe} alt="John Doe" />
                                    <p className="text-[.75rem] font-normal font-outfit leading-4.5 text-light-text">John Doe</p>
                                </div>
                                <p className="text-[.75rem] font-normal font-outfit leading-4.5 text-light-text-two">09:30 AM, 02 Feb, 2025</p>
                            </div>
                        </div>
                    </div>

                    <div className={`w-full flex flex-col justify-start items-start gap-3 pb-3`}>
                        <div className="w-full flex flex-col justify-start items-start gap-5">
                            <div className="w-[142px] pr-4 gap-2 flex justify-center items-center h-[24px] rounded-2xl bg-green-two">
                                <span className="flex justify-center items-center w-6 h-6 rounded-3xl bg-good text-white text-[.75rem] font-normal leading-4.5">2</span>
                                <p className="text-light-text font-normal font-outfit text-[.75rem] leading-4.5">Inputter Approval</p>
                            </div>
                            <div className="px-5 w-full flex justify-start lg:justify-between items-start lg:items-center gap-3">
                                <div className="flex justify-center items-center gap-2">
                                    <img className="w-8 h-8 rounded-3xl" src={doe} alt="John Doe" />
                                    <p className="text-[.75rem] font-normal font-outfit leading-4.5 text-light-text">Micheal Scott</p>
                                </div>
                                <p className="text-[.75rem] font-normal font-outfit leading-4.5 text-light-text-two">09:30 AM, 02 Feb, 2025</p>
                            </div>
                        </div>
                    </div>


                    <div className={`w-full flex flex-col justify-start items-start gap-3 pb-3`}>
                        <div className="w-full flex flex-col justify-start items-start gap-5">
                            <div className="w-[139px] pr-4 gap-2 flex justify-center items-center h-[24px] rounded-2xl bg-green-two">
                                <span className="flex justify-center items-center w-6 h-6 rounded-3xl bg-good text-white text-[.75rem] font-normal leading-4.5">3</span>
                                <p className="text-light-text font-normal font-outfit text-[.75rem] leading-4.5">Legal Approval</p>
                            </div>
                            <div className="px-5 w-full flex justify-start lg:justify-between items-start lg:items-center gap-3">
                                <div className="flex justify-center items-center gap-2">
                                    <img className="w-8 h-8 rounded-3xl" src={doe} alt="John Doe" />
                                    <p className="text-[.75rem] font-normal font-outfit leading-4.5 text-light-text">You</p>
                                </div>
                                <p className="text-[.75rem] font-normal font-outfit leading-4.5 text-light-text-two">09:30 AM, 02 Feb, 2025</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>

        <div className="flex justify-center items-center gap-6">
            <Button onClick={() => setReportDetails(false)} className="text-white bg-primary cursor-pointer h-[56px] w-[172px] py-2 px-1.5 flex justify-center items-center gap-2.5 rounded-2xl">Close <IoIosArrowForward/></Button>
        </div>
    </div>
  )
}

export default LeadsHistoryDetailsReportModal