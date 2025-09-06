import React from 'react'
import Input from '../../input/Input'
import { BsCheck2Circle } from 'react-icons/bs'
import Button from '../../button/Button'
import SelectField from '../../select-field/SelectField'
import Form from '../../form/Form'

const BasicDetails = ({ setCurrentTab }) => {
  return (
    <div className='w-full bg-white rounded-3xl h-full xl:h-[718px] px-5 py-4 flex flex-col justify-start items-start gap-8'>
        <div className='w-full flex justify-start items-center'>
            <h1 className='text-gray-ten w-[20%] xl:w-[13%] leading-6 font-outfit font-semibold text-[1rem]'>Basic Details</h1>
            <div className='w-full h-[1px] bg-button-border-ash'></div>
        </div>
        <Form className="w-full h-full xl:h-[718px] mx-auto flex flex-col justify-between items-end gap-10">
            <div className='w-full flex flex-col justify-start items-start gap-8'>
                <div className='w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-items-center place-items-start gap-6'>
                    <SelectField
                        label="Lead type"
                        type="text"
                        name="leadType"
                        // value={formData.userName}
                        // onChange={handleChange}
                        // error={errors.userName}
                        required
                        labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                        inputClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-12 xl:h-14 px-5 xl:px-6 w-full  bg-white outline-none flex justify-between items-center placeholder:text-[.875rem]'
                    />
                    
                    <Input
                        label="Company Registration Name"
                        type="text"
                        name="companyName"
                        // value={formData.userName}
                        // onChange={handleChange}
                        placeholder="Joe Services"
                        // error={errors.userName}
                        required
                        labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                        inputClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-12 xl:h-14 px-5 xl:px-6 w-full  bg-white outline-none placeholder:text-[.875rem]'
                    />
                    
                    <Input
                        label="CAC Registration Number"
                        type="text"
                        name="cacNumber"
                        // value={formData.userName}
                        // onChange={handleChange}
                        placeholder="CAC-000000000000000"
                        // error={errors.userName}
                        required
                        labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                        inputClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-12 xl:h-14 px-5 xl:px-6 w-full  bg-white outline-none placeholder:text-[.875rem]'
                    />
                </div>
                <div className='w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-items-center place-items-start gap-6'>
                    <Input
                        label="Company address"
                        type="text"
                        name="userName"
                        // value={formData.userName}
                        // onChange={handleChange}
                        placeholder="25 Johns Street, Lekki, Lagos"
                        // error={errors.userName}
                        required
                        labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                        inputClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-12 xl:h-14 px-5 xl:px-6 w-full  bg-white outline-none placeholder:text-[.875rem]'
                    />
                </div>
            </div>
            <div className='flex justify-end items-end w-full pt-5 border-t border-button-border-ash'>
                <Button onClick={() => setCurrentTab("Contact Person Details")} className='bg-primary w-full sm:w-[211px] h-[54px] rounded-3xl py-[15px] text-white font-normal text-[.875rem] leading-[17.64px] flex justify-center items-center gap-2'>
                    <BsCheck2Circle size={22} />
                    <p>Save Changes</p>
                </Button>
            </div>
        </Form>
    </div>
  )
}

export default BasicDetails


