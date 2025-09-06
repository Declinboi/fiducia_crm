import React from 'react'
import Form from '../../form/Form'
import Input from '../../input/Input'
import Button from '../../button/Button'
import { BsCheck2Circle } from 'react-icons/bs'
import SelectField from '../../select-field/SelectField'

const LeadOnboardingDetails = ({isSingleLead, setIsSingleLead}) => {
  return (
    <div className='w-full lg:w-[84%] bg-white rounded-3xl h-full xl:h-[706px] px-5 py-4 flex flex-col justify-start items-start gap-8'>
        <div className='w-full flex justify-start items-center'>
            <h1 className='text-gray-ten w-[13%] leading-6 font-outfit font-semibold text-[1rem]'>Contact Person Details</h1>
            <div className='w-full h-[1px] bg-button-border-ash'></div>
        </div>
        <Form className="w-full h-full xl:h-[718px] mx-auto flex flex-col justify-between items-end gap-10">
            <div className='w-full flex flex-col justify-start items-start gap-8'>
                <div className='w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-items-center place-items-start gap-6'>
                    
                    <Input
                        label="Contact Name"
                        type="text"
                        name="contactName"
                        // value={formData.userName}
                        // onChange={handleChange}
                        placeholder="John Doe"
                        // error={errors.userName}
                        required
                        labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                        inputClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-14 px-6 w-full  bg-white outline-none placeholder:text-[.875rem]'
                    />

                    <Input
                        label="Mobile Number"
                        type="text"
                        name="mobileNumber"
                        // value={formData.userName}
                        // onChange={handleChange}
                        placeholder="+2349087653222"
                        // error={errors.userName}
                        required
                        labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                        inputClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-14 px-6 w-full  bg-white outline-none placeholder:text-[.875rem]'
                    />

                    <Input
                        label="Email Address"
                        type="text"
                        name="emailAddress"
                        // value={formData.userName}
                        // onChange={handleChange}
                        placeholder="johndoe@gmail.com"
                        // error={errors.userName}
                        required
                        labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                        inputClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-14 px-6 w-full  bg-white outline-none placeholder:text-[.875rem]'
                    />

                    <SelectField
                        label="Assigned RM"
                        type="text"
                        name="assignedRm"
                        // value={formData.userName}
                        // onChange={handleChange}
                        // error={errors.userName}
                        required
                        labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                        inputClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-14 px-6 w-full flex justify-between items-center cursor-pointer bg-white outline-none placeholder:text-[.875rem]'
                    />

                    <SelectField
                        label="Status"
                        type="text"
                        name="status"
                        // value={formData.userName}
                        // onChange={handleChange}
                        // error={errors.userName}
                        required
                        labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                        inputClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-14 px-6 w-full flex justify-between items-center cursor-pointer bg-white outline-none placeholder:text-[.875rem]'
                    />

                    <SelectField
                        label="Priority"
                        type="text"
                        name="priority"
                        // value={formData.userName}
                        // onChange={handleChange}
                        // error={errors.userName}
                        required
                        labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                        inputClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-14 px-6 w-full flex justify-between items-center cursor-pointer bg-white outline-none placeholder:text-[.875rem]'
                    />

                    <SelectField
                        label="Lead source"
                        type="text"
                        name="leadSource"
                        // value={formData.userName}
                        // onChange={handleChange}
                        // error={errors.userName}
                        required
                        labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                        inputClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-14 px-6 w-full flex justify-between items-center cursor-pointer bg-white outline-none placeholder:text-[.875rem]'
                    />
                    
                    <Input
                        label="Notes / Comments"
                        type="text"
                        name="comment"
                        // value={formData.userName}
                        // onChange={handleChange}
                        placeholder="Enter text"
                        // error={errors.userName}
                        required
                        labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                        inputClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-14 px-6 w-full  bg-white outline-none placeholder:text-[.875rem]'
                    />
                    
                </div>
            </div>
            <div className='flex justify-end items-end w-full pt-5 border-t border-button-border-ash'>
                <Button className='bg-primary w-full sm:w-[211px] h-[54px] rounded-3xl py-[15px] px-[64px] text-white font-normal text-[.875rem] leading-[17.64px] flex justify-center items-center gap-2'>
                    <BsCheck2Circle size={22} />
                    <p>Proceed</p>
                </Button>
            </div>
        </Form>
    </div>
  )
}

export default LeadOnboardingDetails