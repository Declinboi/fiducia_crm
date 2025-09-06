import React from 'react'
import { AnimatePresence } from 'motion/react'
import React from 'react'
import * as motion from "motion/react-client"
import Form from '../../form/Form'
import Input from '../../input/Input'
import Button from '../../button/Button'
import { LuPenLine } from 'react-icons/lu'
import cancel from '../../../assets/icons/cancel-icon.webp'
import { BsCheck2Circle } from 'react-icons/bs'
import CreateLeadModalLayout from './CreateLeadModalLayout'
import SelectField from '../../select-field/SelectField'



const InvalidEntriesView = () => {
  return (
   <CreateLeadModalLayout>
        <div className='flex justify-between items-center w-full'>
            <h1 className='text-[1.5rem] font-medium text-light-text leading-[30.24px] font-outfit'>Single Lead Onboarding Details</h1>
            <Button onClick={() => setIsSingleLead(false)} className='w-[119px] h-[54px] py-[15px] px-[24px] rounded-2xl bg-white border-gray-nine flex justify-center items-center gap-3 font-outfit cursor-pointer'>
                <img width={24} height={24} src={cancel} alt="Cancel Icon" />
                <p className='text-[.75rem] font-medium leading-[17.64px] text-light-text'>Close</p>
            </Button>
        </div>
        <div className='w-full flex flex-col lg:flex-row justify-between items-start gap-10 h-full'>
            <div className='w-full lg:w-[16%] h-full flex flex-col justify-start items-start gap-4'>
                <div className='text-primary leading-[21px] font-semibold text-[.875rem] font-outfit gap-4 flex justify-start items-center'>
                    <LuPenLine size={18}/>
                    <p>Basic Details</p>
                </div>
                <div className='h-[32px] w-[2px] rounded-xl bg-blue-three mx-1'></div>
                <div className='text-gray-eleven leading-[21px] font-light text-[.875rem] font-outfit gap-4 flex justify-center items-center'>
                    <div className='w-[13.33px] h-[13.33px] border border-gray-eleven rounded-3xl'></div>
                    <p>Contact Person Details</p>
                </div>
            </div>
            <div className='w-full lg:w-[84%] bg-white rounded-3xl h-full xl:h-[706px] px-5 py-4 flex flex-col justify-start items-start gap-8'>
                <div className='w-full flex justify-start items-center'>
                    <h1 className='text-gray-ten w-[13%] leading-6 font-outfit font-semibold text-[1rem]'>Basic Details</h1>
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

                                inputClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-14 px-6 w-full flex justify-between items-center cursor-pointer bg-white outline-none placeholder:text-[.875rem]'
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

                                inputClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-14 px-6 w-full  bg-white outline-none placeholder:text-[.875rem]'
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

                                inputClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-14 px-6 w-full  bg-white outline-none placeholder:text-[.875rem]'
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
        </div>
   </CreateLeadModalLayout>
  )
}

export default InvalidEntriesView