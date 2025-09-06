import React, { useState } from 'react'
import Form from '../../form/Form'
import SelectField from '../../select-field/SelectField'
import Input from '../../input/Input'
import Button from '../../button/Button'
import { BsCheck2Circle } from 'react-icons/bs'
import CheckBox from '../../checkbox/CheckBox'
import * as motion from "motion/react-client";
import { AnimatePresence } from 'motion/react'
import RegisterAsOptions from '../RegisterAsOptions'

const BasicDetails = ({factoring, setFactoring, reverseFactoring, setReverseFactoring, buyInterest, setBuyInterest}) => {
    const [registerAs, setRegisterAs] = useState(false);
    const [currentOption, setCurrentOption] = useState("Supplier")
  return (
    <div className='w-full bg-white rounded-3xl h-full xl:h-[718px] px-5 py-4 flex flex-col justify-start items-start gap-8'>
        <div className='w-full flex flex-col xl:flex-row justify-start items-start xl:items-center gap-2 xl:gap-8'>
            <h1 className='text-gray-ten xl:w-[15%] leading-6 font-outfit font-semibold text-[1rem]'>Basic Details</h1>
            <div className='w-full xl:w-[95%] h-[1px] bg-button-border-ash'></div>
        </div>
        <Form className='w-full flex flex-col justify-between items-start gap-8 h-full'>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-items-center place-items-center gap-6 w-full'>

                <div className='relative w-full'>
                    <motion.button
                        className='w-full bg-white rounded-xl p-3 flex justify-start items-end gap-2 cursor-pointer'
                        onClick={() => setRegisterAs(!registerAs)}
                        whileTap={{ y: 1 }}
                    >
                        <SelectField
                            label="Register As"
                            type="text"
                            name="registerAs"
                            // value={formData.userName}
                            // onChange={handleChange}
                            // error={errors.userName}
                            text={currentOption}
                            required
                            labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                            inputClassName='border border-gray-border-two text-[1rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-14 px-6 w-full flex justify-between items-center cursor-pointer bg-white outline-none placeholder:text-[.875rem]'
                        /> 
                    </motion.button>
                    <AnimatePresence initial={false}>
                        {registerAs ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0 }}
                                key="box"
                            >
                            <RegisterAsOptions currentOption={currentOption} setCurrentOption={setCurrentOption} setRegisterAs={setRegisterAs} />
                            </motion.div>
                        ) : null}
                    </AnimatePresence>
                </div>

                <Input
                    label="Company Registration Name"
                    type="text"
                    name="companyName"
                    // value={formData.userName}
                    // onChange={handleChange}
                    placeholder="Enter Company Name"
                    // error={errors.userName}
                    required
                    labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                    inputClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-14 px-6 w-full bg-white outline-none placeholder:text-[.875rem]'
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
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-items-center place-items-center gap-6 w-full'>
                  
                <Input
                    label="Trading Name"
                    type="text"
                    name="tradingName"
                    // value={formData.userName}
                    // onChange={handleChange}
                    placeholder="Enter Trading Name"
                    // error={errors.userName}
                    required
                    labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                    inputClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-14 px-6 w-full bg-white outline-none placeholder:text-[.875rem]'
                />
                <Input
                    label="Business Category"
                    type="text"
                    name="businessCategory"
                    // value={formData.userName}
                    // onChange={handleChange}
                    placeholder="Enter category"
                    // error={errors.userName}
                    required
                    labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                    inputClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-14 px-6 w-full  bg-white outline-none placeholder:text-[.875rem]'
                />
                <SelectField
                    label="Business Sector"
                    type="text"
                    name="businessSector"
                    // value={formData.userName}
                    // onChange={handleChange}
                    // error={errors.userName}
                    required
                    labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                    inputClassName='border border-gray-border-two text-[1rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-14 px-6 w-full flex justify-between items-center cursor-pointer bg-white outline-none placeholder:text-[.875rem]'
                />
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 justify-items-center place-items-center gap-6 w-full lg:w-[60%]'>
               
                <SelectField
                    label="Company Type"
                    type="text"
                    name="companyType"
                    // value={formData.userName}
                    // onChange={handleChange}
                    // error={errors.userName}
                    required
                    labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                    inputClassName='border border-gray-border-two text-[1rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-14 px-6 w-full flex justify-between items-center cursor-pointer bg-white outline-none placeholder:text-[.875rem]'
                />
                <SelectField
                    label="Annual Turnover (NGN)"
                    type="text"
                    name="annualTurnover"
                    // value={formData.userName}
                    // onChange={handleChange}
                    // error={errors.userName}
                    required
                    labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                    inputClassName='border border-gray-border-two text-[1rem] text-general-text leading-[20.16px] font-normal rounded-3xl h-14 px-6 w-full flex justify-between items-center cursor-pointer bg-white outline-none placeholder:text-[.875rem]'
                /> 
            </div>
            <div className='flex flex-col justify-center items-start gap-5 w-full lg:w-[60%] pr-2'>
                <label htmlFor="products" className='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit'>Products</label>
                <div className='flex flex-col lg:flex-row justify-start items-start gap-3'>
                    <div className='flex flex-col lg:flex-row justify-center items-center gap-2.5'>
                        <CheckBox className={`w-6 h-6 flex justify-center items-center rounded-[9px] border-[.75px] transition-all ${factoring ? 'bg-primary border-primary' : "bg-background border-light-text-two"}`} checked={factoring} setFactoring={setFactoring} />
                        <p className='text-remember-me leading-[17.64px] font-normal font-outfit text-[.875rem]'>Factoring</p>
                    </div>
                    <div className='flex flex-col lg:flex-row justify-center items-center gap-2.5'>
                        <CheckBox className={`w-6 h-6 flex justify-center items-center rounded-[9px] border-[.75px] transition-all ${reverseFactoring ? 'bg-primary border-primary' : "bg-background border-light-text-two"}`} checked={reverseFactoring} setReverseFactoring={setReverseFactoring} />
                        <p className='text-remember-me leading-[17.64px] font-normal font-outfit text-[.875rem]'>Reverse Factoring</p>
                    </div>
                    <div className='flex flex-col lg:flex-row justify-center items-center gap-2.5'>
                        <CheckBox className={`w-6 h-6 flex justify-center items-center rounded-[9px] border-[.75px] transition-all ${buyInterest ? 'bg-primary border-primary' : "bg-background border-light-text-two"}`} checked={buyInterest} setBuyInterest={setBuyInterest} />
                        <p className='text-remember-me leading-[17.64px] font-normal font-outfit text-[.875rem]'>Reverse Factoring Buyer Interest</p>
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

export default BasicDetails