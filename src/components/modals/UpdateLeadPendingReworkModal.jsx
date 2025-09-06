import { useEffect, useRef, useState } from "react"
import { HiMiniXMark } from "react-icons/hi2"
import { IoIosArrowForward, IoIosArrowUp } from "react-icons/io";
import Button from "../button/Button";
import { MdOutlineCancel } from "react-icons/md";
import SelectFieldTwo from "../select-field/SelectFieldTwo";
import Input from "../input/Input";
import SingleDatePicker from "../date-pickers/SingleDatePicker";
import TextArea from "../text-area/TextArea";

const UpdateLeadPendingReworkModal = ({setLeadRework}) => {

    const [isReworkFeedback, setIsReworkFeedback] = useState(false);


    const [selectedDate, setSelectedDate] = useState(new Date());
    const [open, setOpen] = useState(false);
    const datePickerRef = useRef(null); 


    useEffect(() => {
      function handleClickOutside(event) {
        if (datePickerRef.current && !datePickerRef.current.contains(event.target)) {
          setOpen(false);
        }
      }

      if (open) {
        document.addEventListener("mousedown", handleClickOutside);
      }

      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
      };
    }, [open]);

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
    <div className='w-[85%] xl:w-[563px] mt-10 bg-input p-6 rounded-2xl flex flex-col justify-end items-end gap-6'>
        <div className="flex flex-col justify-center items-center w-full gap-4 ">
            <div className='flex justify-between items-center w-full gap-3'>
                <h1 className='font-outfit font-medium leading-9 text-[1.5rem] text-light-text'>Lead Pending Rework</h1>
                <div 
                    onClick={() => {
                        setLeadRework(false)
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
            <div onClick={() => setIsReworkFeedback(prev => !prev)} className="py-2 transition-all cursor-pointer flex justify-center items-center gap-3">
                <h2 className="text-light-text font-outfit font-semibold leading-6 text-[1rem]">Rework Feedback</h2>
                <IoIosArrowUp className={`text-[1.25rem] text-primary duration-200 ${isReworkFeedback ? 'rotate-180' : '-rotate-0'}`} />
            </div>
            <div className={`transition-all ${isReworkFeedback ? 'h-full opacity-100' : 'h-0 opacity-0'} w-full flex flex-col justify-start items-start gap-6`}>
                <TextArea
                    label="Feedback Name"
                    type="text"
                    name="feedbackName"
                    // value={formData.userName}
                    // onChange={handleChange}
                    placeholder="Enter comment"
                    // error={errors.userName}
                    required
                    labelClassName='text-light-text-two font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'
                    textareaClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-2xl h-[112px] p-4 w-full bg-white outline-none placeholder:text-[.875rem]'
                />
                
                
                <SingleDatePicker
                    label="Deferred Date"
                    selectedDate={selectedDate} 
                    setSelectedDate={setSelectedDate} 
                    setOpen={setOpen} 
                    open={open} 
                    datePickerRef={datePickerRef} 
                    labelClassName='text-light-text-two font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'
                    inputClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-14 px-6 w-full bg-white outline-none placeholder:text-[.875rem]'
                />
            </div>


        </div>

        <div className="flex justify-center items-center gap-6">
            <Button className="text-white bg-primary h-[56px] w-[172px] py-2 px-2 flex justify-center items-center gap-2.5 rounded-2xl font-normal font-outfit">
                Update
                <IoIosArrowForward/>
            </Button>
        </div>
    </div>
  )
}

export default UpdateLeadPendingReworkModal