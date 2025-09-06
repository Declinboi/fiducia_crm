import React from 'react'
import Form from '../../form/Form'
import SelectField from '../../select-field/SelectField'
import Input from '../../input/Input'
import Button from '../../button/Button'
import { BsCheck2Circle } from 'react-icons/bs'

const ContactPersonDetails = () => {
  return (
    <div className='w-full bg-white rounded-3xl h-full xl:h-[718px] px-5 py-4 flex flex-col justify-start items-start gap-8'>
        <div className='w-full flex flex-col xl:flex-row justify-start items-start xl:items-center gap-2 xl:gap-4'>
            <h1 className='text-gray-ten xl:w-[20%] leading-6 font-outfit font-semibold text-[1rem]'>Contact Person Details</h1>
            <div className='w-full xl:w-[80%] h-[1px] bg-button-border-ash'></div>
        </div>
        <Form className='w-full flex flex-col justify-between items-start gap-8 h-full'>
            <div className='w-full flex flex-col justify-center items-start gap-10'>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-items-center place-items-center gap-6 w-full'>
                    <Input
                        label="Contact Name"
                        type="text"
                        name="contactname"
                        // value={formData.userName}
                        // onChange={handleChange}
                        placeholder="Enter Contact Name"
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
                        placeholder="Enter Mobile Number"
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
                        placeholder="johndoe@gmail.com"
                        // error={errors.userName}
                        required
                        labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                        inputClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-14 px-6 w-full  bg-white outline-none placeholder:text-[.875rem]'
                    />
                </div>     
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-items-center place-items-center gap-6 w-full'>
                    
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
                    
                    <SelectField
                        label="Rm Name"
                        type="text"
                        name="rmName"
                        // value={formData.userName}
                        // onChange={handleChange}
                        // error={errors.userName}
                        required
                        labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                        inputClassName='border border-gray-border-two text-[1rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-14 px-6 w-full flex justify-between items-center cursor-pointer bg-white outline-none placeholder:text-[.875rem]'
                    />

                    <SelectField
                        label="ARM Name"
                        type="text"
                        name="armName"
                        // value={formData.userName}
                        // onChange={handleChange}
                        // error={errors.userName}
                        required
                        labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                        inputClassName='border border-gray-border-two text-[1rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-14 px-6 w-full flex justify-between items-center cursor-pointer bg-white outline-none placeholder:text-[.875rem]'
                    />
                </div>
                <div className='grid grid-cols-1 md:grid-cols-2 justify-items-center place-items-center gap-6 w-full lg:w-[60%]'>
                
                    <Input
                        label="Telephone Number"
                        type="text"
                        name="teleNumber"
                        // value={formData.userName}
                        // onChange={handleChange}
                        placeholder="+234901234567"
                        // error={errors.userName}
                        required
                        labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                        inputClassName='border border-gray-five text-[1rem] placeholder:text-[.875rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-14 px-6 w-full bg-white outline-none'
                    />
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

export default ContactPersonDetails