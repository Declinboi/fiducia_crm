import { useState } from "react"
import { HiMiniXMark } from "react-icons/hi2"
import { IoIosArrowForward, IoIosArrowUp } from "react-icons/io";
import Button from "../button/Button";
import { MdOutlineCancel } from "react-icons/md";
import SelectFieldTwo from "../select-field/SelectFieldTwo";

const AssignLeadsModal = ({setLeadsPendingModal}) => {

    const [isAssignment, setIsAssignment] = useState(false);
    const [isWorkHistory, setIsWorkHistory] = useState(false);
    const [selectValue, setSelectValue] = useState("Select Operations Inputter");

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
    ]
  
  return (
    <div className='w-[85%] xl:w-[563px] bg-input overflow-auto p-6 rounded-2xl flex flex-col justify-end items-end gap-6'>
        <div className="flex flex-col justify-center items-center w-full gap-4">
            <div className='flex justify-between items-center w-full gap-3'>
                <h1 className='font-outfit font-medium leading-9 text-[1.5rem] text-light-text'>Assign Lead</h1>
                <div 
                    onClick={() => {
                        setLeadsPendingModal(false)
                    }} 
                    className='cursor-pointer w-8 h-8 rounded-xl bg-gray-background-two flex justify-center items-center'>
                    <HiMiniXMark className='text-black text-[1.125rem]'/>
                </div>
            </div>
            <div className="w-full h-[1px] rounded-3xl bg-gray-border-two"></div>
        </div>
        <div className={`w-full transition-all flex flex-col justify-start items-start gap-8`}>
            <div className={`transition-all w-full flex flex-col justify-start items-start gap-6`}>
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
            
        <div className="w-full h-[1px] rounded-3xl bg-gray-border-two"></div>


        <div className={`w-full transition-all flex flex-col justify-start items-start gap-3`}>
            <div onClick={() => setIsAssignment(prev => !prev)} className="py-2 transition-all cursor-pointer flex justify-center items-center gap-3">
                <h2 className="text-light-text font-outfit font-semibold leading-6 text-[1rem]">Assignment</h2>
                <IoIosArrowUp className={`text-[1.25rem] text-primary duration-200 ${isAssignment ? 'rotate-180' : '-rotate-0'}`} />
            </div>
            <div className={`transition-all ${isAssignment ? 'h-full opacity-100' : 'h-0 opacity-0'} w-full flex flex-col justify-start items-start gap-6`}>
                <SelectFieldTwo
                    label="Operations Inputter"
                    type="text"
                    name="assignedRm"
                    text={selectValue}
                    // value={formData.userName}
                    // onChange={handleChange}
                    // error={errors.userName}
                    required
                    labelClassName='text-light-text-two font-normal leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-1.5'
                    inputClassName='border border-gray-five text-[1rem] text-light-text-two leading-[20.16px] font-normal rounded-2xl h-[56px] py-3 px-[15px] w-full flex justify-between items-center gap-2.5 cursor-pointer bg-white outline-none'
                />
            </div>
        </div>

        <div className="flex justify-center items-center gap-6">
            <Button className="text-white bg-primary h-[56px] w-[172px] py-2 px-2 flex justify-center items-center gap-2.5 rounded-2xl font-medium font-outfit">
                Assign to Inputter 
                <IoIosArrowForward/>
            </Button>
        </div>
    </div>
  )
}

export default AssignLeadsModal