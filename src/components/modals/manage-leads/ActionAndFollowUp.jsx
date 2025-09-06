import React from 'react'
import Input from '../../input/Input'
import { BsCheck2Circle } from 'react-icons/bs'
import Button from '../../button/Button'
import SelectField from '../../select-field/SelectField'
import Form from '../../form/Form'

const ActionAndFollowUp = ({ setEditModal, setLeadUpdatedModal }) => {
  return (
    <div className='w-full bg-white rounded-3xl h-full xl:h-[706px] px-5 py-4 flex flex-col justify-start items-start gap-8'>
        <div className='w-full flex justify-start items-center'>
            <h1 className='text-gray-ten w-[25%] leading-6 font-outfit font-semibold text-[1rem]'>Action & Follow Up</h1>
            <div className='w-full h-[1px] bg-button-border-ash'></div>
        </div>
        <Form className="w-full h-full xl:h-[718px] mx-auto flex flex-col justify-between items-end gap-10">
            <div className='w-full flex flex-col justify-start items-start gap-8'>
                <div className='w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-items-center place-items-start gap-6'>

                    
                    <Input
                        label="Action Details/Reason"
                        type="text"
                        name="reason"
                        // value={formData.userName}
                        // onChange={handleChange}
                        placeholder="-"
                        // error={errors.userName}
                        required
                        labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                        inputClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-12 xl:h-14 px-5 xl:px-6 w-full  bg-white outline-none placeholder:text-[.875rem]'
                    />
                    
                    <Input
                        label="Action Date"
                        type="text"
                        name="actionDate"
                        // value={formData.userName}
                        // onChange={handleChange}
                        placeholder="-"
                        // error={errors.userName}
                        required
                        labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                        inputClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-12 xl:h-14 px-5 xl:px-6 w-full  bg-white outline-none placeholder:text-[.875rem]'
                    />

                    <SelectField
                        label="Follow Up Action"
                        type="text"
                        name="followUpAction"
                        // value={formData.userName}
                        // onChange={handleChange}
                        // error={errors.userName}
                        required
                        labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                        inputClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-12 xl:h-14 px-5 xl:px-6 w-full  bg-white outline-none flex justify-between items-center placeholder:text-[.875rem]'
                    />
                </div>
                <div className='w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-items-center place-items-start gap-6'>

                    
                    <Input
                        label="Follow Up Remark"
                        type="text"
                        name="remark"
                        // value={formData.userName}
                        // onChange={handleChange}
                        placeholder="-"
                        // error={errors.userName}
                        required
                        labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                        inputClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-12 xl:h-14 px-5 xl:px-6 w-full  bg-white outline-none placeholder:text-[.875rem]'
                    />
                    
                    <Input
                        label="Follow Up Date & Time"
                        type="text"
                        name="followUpDate"
                        // value={formData.userName}
                        // onChange={handleChange}
                        placeholder="-"
                        // error={errors.userName}
                        required
                        labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                        inputClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-12 xl:h-14 px-5 xl:px-6 w-full  bg-white outline-none placeholder:text-[.875rem]'
                    />

                    <SelectField
                        label="Completion"
                        type="text"
                        name="completion"
                        // value={formData.userName}
                        // onChange={handleChange}
                        // error={errors.userName}
                        required
                        labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                        inputClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-12 xl:h-14 px-5 xl:px-6 w-full  bg-white outline-none flex justify-between items-center placeholder:text-[.875rem]'
                    />
                </div>
                <div className='w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-items-center place-items-start gap-6'>

                    
                    <Input
                        label="Action Taken By"
                        type="text"
                        name="takenBy"
                        // value={formData.userName}
                        // onChange={handleChange}
                        placeholder="-"
                        // error={errors.userName}
                        required
                        labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                        inputClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-12 xl:h-14 px-5 xl:px-6 w-full  bg-white outline-none placeholder:text-[.875rem]'
                    />
                </div>
            </div>
            <div className='flex justify-end items-end w-full pt-5 border-t border-button-border-ash'>
                <Button onClick={() => {
                    setEditModal(false);
                    setLeadUpdatedModal(true);
                }} className='bg-primary w-full sm:w-[211px] h-[54px] rounded-3xl py-[15px] text-white font-normal text-[.875rem] leading-[17.64px] flex justify-center items-center gap-2'>
                    <BsCheck2Circle size={22} />
                    <p>Save Changes</p>
                </Button>
            </div>
        </Form>
    </div>
  )
}

export default ActionAndFollowUp


