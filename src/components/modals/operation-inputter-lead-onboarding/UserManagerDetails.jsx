import React, { useEffect, useRef, useState } from 'react'
import Form from '../../form/Form'
import SelectField from '../../select-field/SelectField'
import Input from '../../input/Input'
import Button from '../../button/Button'
import { BsCheck2Circle } from 'react-icons/bs'
import { FiPlus } from "react-icons/fi";
import { RiDeleteBin7Line } from "react-icons/ri";
import FileField from '../../file-field/FileField'
import CheckBox from '../../checkbox/CheckBox'
import TextArea from '../../text-area/TextArea'
import SingleDatePicker from '../../date-pickers/SingleDatePicker'


const UserManagerDetails = () => {

    const [fileName, setFileName] = useState("No file selected");
    const [mOfId, setMOfId] = useState(false);
    const [fileNameTwo, setFileNameTwo] = useState("No file selected");

    const handleChange = (e) => {
        const file = e.target.files[0];
        if (file) {
        setFileName(file.name);
        // onChange(e);
        } else {
        setFileName("No file selected");
        }
    };


    const handleChangeTwo = (e) => {
        const file = e.target.files[0];
        if (file) {
        setFileNameTwo(file.name);
        // onChange(e);
        } else {
        setFileNameTwo("No file selected");
        }
    };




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


  return (
    <div className='w-full bg-white rounded-3xl h-full xl:h-[718px] px-5 py-4 flex flex-col justify-start items-start gap-8'>
        <div className='w-full flex flex-col xl:flex-row justify-start items-start xl:items-center gap-2 xl:gap-8'>
            <h1 className='text-gray-ten xl:w-[22%] leading-6 font-outfit font-semibold text-[1rem]'>User Manager Details</h1>
            <div className='w-full xl:w-[78%] h-[1px] bg-button-border-ash'></div>
        </div>
        <div className='flex flex-col xl:flex-row w-full justify-start xl:justify-between items-start xl:items-center gap-3'>
            <div className='w-[91.6px] gap-6 h-[56px] text-primary font-outfit leading-4 text-[1rem] flex justify-center items-center border-b-4 border-primary font-semibold'>
                <p>User 1</p>
            </div>
            <div className='flex flex-wrap justify-start lg:justify-center items-center gap-3'>
                <Button className='group w-[125px] h-[54px] border bg-gray-three border-button-border-ash py-[15px] px-6 rounded-2xl flex justify-center items-center gap-3 relative text-primary overflow-hidden'>
                    {/* <div className='absolute w-full h-full bg-gray-three z-10 group-active:backdrop-blur-md'></div> */}
                    <RiDeleteBin7Line className='text-red-text' size={24}/>
                    <p className='relative z-20 group-active:blur-sm text-gray-thirteen'>Delete</p>
                </Button>


                <Button className='w-[139px] h-[54px] border bg-blue-six text-primary leading-[17.64px] font-outfit text-[.875rem] font-medium py-[15px] px-6 rounded-2xl flex justify-center items-center gap-3'>
                    <FiPlus size={22}/>
                    <p>Add new</p>
                </Button>
            </div>
        </div>
        <Form className='overflow-auto w-full flex flex-col justify-between items-start gap-8'>
            <div className='w-full flex flex-col justify-center items-start gap-10'>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-items-center place-items-center gap-6 w-full'>
                    <Input
                        label="Name"
                        type="text"
                        name="name"
                        // value={formData.userName}
                        // onChange={handleChange}
                        placeholder="Enter Name"
                        // error={errors.userName}
                        required
                        labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                        inputClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-14 px-6 w-full bg-white outline-none placeholder:text-[.875rem]'
                    />
                    <Input
                        label="Email Address"
                        type="text"
                        name="emailAddress"
                        // value={formData.userName}
                        // onChange={handleChange}
                        placeholder="Johndoe@gmail.com"
                        // error={errors.userName}
                        required
                        labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                        inputClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-14 px-6 w-full bg-white outline-none placeholder:text-[.875rem]'
                    />

                    <SingleDatePicker 
                        label="Date of Birth"
                        selectedDate={selectedDate} 
                        setSelectedDate={setSelectedDate} 
                        setOpen={setOpen} 
                        open={open} 
                        datePickerRef={datePickerRef} 
                        labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'
                        inputClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-14 px-6 w-full bg-white outline-none placeholder:text-[.875rem]'
                    />
                </div>     
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-items-center place-items-center gap-6 w-full'>
                    
                    <Input
                        label="BVN (Bank Verification Number)"
                        type="text"
                        name="bvn"
                        // value={formData.userName}
                        // onChange={handleChange}
                        placeholder="-"
                        // error={errors.userName}
                        required
                        labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                        inputClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-14 px-6 w-full bg-white outline-none placeholder:text-[.875rem]'
                    />
                    
                    
                    <Input
                        label="Designation"
                        type="text"
                        name="designation"
                        // value={formData.userName}
                        // onChange={handleChange}
                        placeholder="-"
                        // error={errors.userName}
                        required
                        labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                        inputClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-14 px-6 w-full bg-white outline-none placeholder:text-[.875rem]'
                    />

                    <Input
                        label="Mobile Number"
                        type="text"
                        name="mobileNumber"
                        // value={formData.userName}
                        // onChange={handleChange}
                        placeholder="+23498756543"
                        // error={errors.userName}
                        required
                        labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                        inputClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-14 px-6 w-full bg-white outline-none placeholder:text-[.875rem]'
                    />
                </div>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-items-center place-items-center gap-6 w-full'>
                
                    <Input
                        label="NIN (National Identification Number)"
                        type="text"
                        name="nin"
                        // value={formData.userName}
                        // onChange={handleChange}
                        placeholder="-"
                        // error={errors.userName}
                        required
                        labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                        inputClassName='border border-gray-five text-[1rem] placeholder:text-[.875rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-14 px-6 w-full bg-white outline-none'
                    />

                    <SelectField
                        label="Nationality"
                        type="text"
                        name="nationality"
                        // value={formData.userName}
                        // onChange={handleChange}
                        // error={errors.userName}
                        required
                        labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                        inputClassName='border border-gray-border-two text-[1rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-14 px-6 w-full flex justify-between items-center cursor-pointer bg-white outline-none placeholder:text-[.875rem]'
                    />  

                    <Input
                        label="Address Line 1"
                        type="text"
                        name="adressLine1"
                        // value={formData.userName}
                        // onChange={handleChange}
                        placeholder="-"
                        // error={errors.userName}
                        required
                        labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                        inputClassName='border border-gray-five text-[1rem] placeholder:text-[.875rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-14 px-6 w-full bg-white outline-none'
                    />
                </div>

                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-items-start place-items-start gap-6 w-full'>
                
                    <FileField
                        label="Means of Identification"
                        type="file"
                        name="meansOfIdentification"
                        // value={formData.userName}
                        // onChange={handleChange}
                        // placeholder="-"
                        // error={errors.userName}
                        required
                        labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                        inputClassName='border border-gray-five text-[1rem] text-[.75rem] text-light-text-two leading-[15.6px] font-medium font-outfit rounded-3xl h-14 px-6 w-full bg-white outline-none flex justify-between items-center'
                        onChange={handleChange}
                        fileName={fileName}
                    />

                    <div className='flex flex-col justify-start items-start gap-2 w-full'>
                        <label className='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit' htmlFor="Means of Identification Deferred">Means of Identification Deferred</label>

                        <div className='flex justify-start items-center py-[16px] pr-2 gap-4'>
                            <CheckBox className={`w-6 h-6 flex justify-center items-center rounded-[9px] border-[.75px] transition-all ${mOfId ? 'bg-primary border-primary' : "bg-background border-gray-thirteen"}`}  mOfId={mOfId} setMOfId={setMOfId} />
                            <p className='text-remember-me leading-[17.64px] text-[.875rem] font-normal font-outfit'>Yes</p>
                        </div>
                    </div>

                    <SingleDatePicker 
                        label="Deferred Date"
                        selectedDate={selectedDate} 
                        setSelectedDate={setSelectedDate} 
                        setOpen={setOpen} 
                        open={open} 
                        datePickerRef={datePickerRef} 
                        labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'
                        inputClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-14 px-6 w-full bg-white outline-none placeholder:text-[.875rem]'
                    />
                </div>

                <div className='grid grid-cols-1 md:grid-cols-2 justify-items-start place-items-start gap-6 w-full lg:w-[66%]'>
                
                    <FileField
                        label="Resident Permit (Non-Nigerians) Upload"
                        type="file"
                        name="residentPermitUpload"
                        // value={formData.userName}
                        // onChange={handleChange}
                        // placeholder="-"
                        // error={errors.userName}
                        required
                        labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                        inputClassName='border border-gray-five text-[1rem] text-[.75rem] text-light-text-two leading-[15.6px] font-medium font-outfit rounded-3xl h-14 px-6 w-full bg-white outline-none flex justify-between items-center'
                        onChange={handleChangeTwo}
                        fileName={fileNameTwo}
                    />

                    <div className='flex flex-col justify-start items-start gap-2'>
                        <label className='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit' htmlFor="Means of Identification Deferred">Resident Permit (Non-Nigerians) Deferred</label>

                        <div className='flex justify-start items-center py-[16px] pr-2 gap-4'>
                            <CheckBox className={`w-6 h-6 flex justify-center items-center rounded-[9px] border-[.75px] transition-all ${mOfId ? 'bg-primary border-primary' : "bg-background border-gray-thirteen"}`}  mOfId={mOfId} setMOfId={setMOfId} />
                            <p className='text-remember-me leading-[17.64px] text-[.875rem] font-normal font-outfit'>Yes</p>
                        </div>
                    </div>
                </div>

                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-items-center place-items-center gap-6 w-full'>

                    <SelectField
                        label="Country"
                        type="text"
                        name="country"
                        // value={formData.userName}
                        // onChange={handleChange}
                        // error={errors.userName}
                        required
                        labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                        inputClassName='border border-gray-border-two text-[1rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-14 px-6 w-full flex justify-between items-center cursor-pointer bg-white outline-none placeholder:text-[.875rem]'
                    />  
                
                    <Input
                        label="Address Line 1"
                        type="text"
                        name="addressLine1"
                        // value={formData.userName}
                        // onChange={handleChange}
                        placeholder="-"
                        // error={errors.userName}
                        required
                        labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                        inputClassName='border border-gray-five text-[1rem] placeholder:text-[.875rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-14 px-6 w-full bg-white outline-none'
                    />

                    <Input
                        label="Address Line 2"
                        type="text"
                        name="adressLine2"
                        // value={formData.userName}
                        // onChange={handleChange}
                        placeholder="-"
                        // error={errors.userName}
                        required
                        labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                        inputClassName='border border-gray-five text-[1rem] placeholder:text-[.875rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-14 px-6 w-full bg-white outline-none'
                    />
                </div>

                <div className='grid grid-cols-1 md:grid-cols-2 justify-items-start place-items-start gap-6 w-full lg:w-[66%]'>
                
                    <div className='flex flex-col justify-start items-start gap-2'>
                        <label className='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit' htmlFor="Means of Identification Deferred">Alert Mode</label>

                        <div className='flex justify-start items-center gap-4 py-[16px] pr-2'>
                            <div className='flex justify-start items-center gap-4'>
                                <CheckBox className={`w-6 h-6 flex justify-center items-center rounded-[9px] border-[.75px] transition-all ${mOfId ? 'bg-primary border-primary' : "bg-background border-gray-thirteen"}`}  mOfId={mOfId} setMOfId={setMOfId} />
                                <p className='text-remember-me leading-[17.64px] text-[.875rem] font-normal font-outfit'>By SMS</p>
                            </div>

                            <div className='flex justify-start items-center gap-4'>
                                <CheckBox className={`w-6 h-6 flex justify-center items-center rounded-[9px] border-[.75px] transition-all ${mOfId ? 'bg-primary border-primary' : "bg-background border-gray-thirteen"}`}  mOfId={mOfId} setMOfId={setMOfId} />
                                <p className='text-remember-me leading-[17.64px] text-[.875rem] font-normal font-outfit'>By Email</p>
                            </div>
                        </div>
                    </div>

                    <div className='flex flex-col justify-start items-start gap-2'>
                        <label className='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit' htmlFor="Means of Identification Deferred">Agree to Terms and Conditions</label>

                        <div className='flex justify-start items-center py-[16px] pr-2 gap-4'>
                            <CheckBox className={`w-6 h-6 flex justify-center items-center rounded-[9px] border-[.75px] transition-all ${mOfId ? 'bg-primary border-primary' : "bg-background border-gray-thirteen"}`}  mOfId={mOfId} setMOfId={setMOfId} />
                            <p className='text-remember-me leading-[17.64px] text-[.875rem] font-normal font-outfit'>Yes</p>
                        </div>
                    </div>


                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-items-center place-items-center gap-6 w-full'>
                        <TextArea
                            label="Remarks"
                            type="text"
                            name="remarks"
                            // value={formData.userName}
                            // onChange={handleChange}
                            placeholder="Remarks"
                            // error={errors.userName}
                            required
                            labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                            textareaClassName='border border-gray-five text-[1rem] placeholder:text-[.875rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-[112px] px-6 py-4 flex justify-start items-start w-full bg-white xl:w-[300px] outline-none'
                        />
                    </div>
                </div>

            </div>
            <div className='flex justify-end items-end w-full pt-5 border-t border-button-border-ash'>
                <Button className='bg-primary w-full md:w-[269px] h-[54px] rounded-2xl py-[15px] px-[54px] text-white font-normal text-[.875rem] leading-[17.64px] flex justify-center items-center gap-2'>
                    <BsCheck2Circle size={22} />
                    <p>Save and Proceed</p>
                </Button>
            </div>
        </Form>
    </div>
  )
}

export default UserManagerDetails