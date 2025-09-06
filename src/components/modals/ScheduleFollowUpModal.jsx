import React, { useState } from 'react'
import Form from '../form/Form'
import Input from '../input/Input'
import SelectField from '../select-field/SelectField'
import Button from '../button/Button'
import { AnimatePresence } from 'motion/react'
import * as motion from "motion/react-client";
import TimeModal from '../../components/modals/TimeModal'
// import CheckBox from '../checkbox/CheckBox'
// import Button from '../button/Button';
// import { PiCalendarDots } from 'react-icons/pi';
// import addUser from '../../assets/icons/add-user-icon.webp';
// import { IoIosArrowDown } from 'react-icons/io';
// import { AnimatePresence } from 'motion/react';
// import SelectLeadsModal from './selectLeadsModal';
// import SelectLeadsModalTwo from './SelectLeadsModalTwo';

const ScheduleFollowUpModal = () => {
    const [isTimeSelectClicked, setIsTimeSelectClicked] = useState(false);
  return (
    <div className='w-full sm:w-[397px] p-3 lg:h-[456px] bg-white shadow-[0px_4px_8px_0px_rgba(0,0,0,0.04)] rounded-3xl border border-button-border-ash transition-all absolute z-50 mt-10 right-[110%] bottom-[102%] flex flex-col justify-start items-start gap-2'>

        <div className='flex flex-col justify-start items-center w-full gap-5'>
            <div className='border-b border-button-border-ash pt-2 pb-3 w-full flex justify-between items-center font-outfit'>
                <h2 className='font-normal leading-[17.64px] text-[.875rem] text-light-text'>Follow up task</h2>
                <p className='font-normal text-[.75rem] leading-[16.12px] text-light-text-two'>Schedule</p>
            </div>
            <Form className='w-full flex flex-col justify-center items-start gap-6'>
                
                <Input
                    // label=""
                    type="text"
                    name="task"
                    // value={formData.userName}
                    // onChange={handleChange}
                    placeholder="Enter task"
                    // error={errors.userName}
                    required
                    labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                    inputClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-2xl h-[54px] px-4 w-full bg-background outline-none placeholder:text-[.875rem]'
                />
                <div className='w-full flex flex-col justify-center items-start gap-3'>
                    <div className='border-b border-button-border-ash pt-2 pb-3 w-full flex justify-between items-center font-outfit'>
                        <h2 className='font-normal leading-[17.64px] text-[.875rem] text-light-text'>Due date & Time</h2>
                    </div>
                    <div className='w-full flex flex-col justify-center items-start gap-5'>
                        <Input
                            // label=""
                            type="text"
                            name="Date"
                            // value={formData.userName}
                            // onChange={handleChange}
                            placeholder="Enter task"
                            // error={errors.userName}
                            required
                            labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                            inputClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-2xl h-[54px] px-4 w-full bg-background outline-none placeholder:text-[.875rem]'
                        />

        <div className='relative w-full'>
            <motion.button
                className={`w-full`}
                onClick={() => setIsTimeSelectClicked(!isTimeSelectClicked)}
                whileTap={{ y: 1 }}
            >
                <SelectField
                    // label="Assigned RM"
                    type="text"
                    name="assignedRm"
                    // value={formData.userName}
                    // onChange={handleChange}
                    // error={errors.userName}
                    required
                    labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                    inputClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-2xl h-[54px] py-3 px-4 w-full flex justify-between items-center gap-2.5 cursor-pointer bg-background outline-none bg-gray-three border border-button-border-ash'
                />
            </motion.button>
            <AnimatePresence initial={false}>
                {isTimeSelectClicked ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0 }}
                        key="box"
                    >
                        <TimeModal />
                    </motion.div>
                ) : null}
            </AnimatePresence>
        </div>
                        

                        {/* TimeModal */}
                    </div>
                </div>
                <div className='w-full flex flex-col lg:flex-row justify-start lg:justify-between items-start lg:items-center gap-4'>
                    <Button className='border border-button-border-ash bg-white rounded-2xl h-[54px] px-3 flex justify-center items-center font-outfit text-[.875rem] leading-[20.16px] font-normal text-light-text-two'>Cancel</Button>
                    <Button className='bg-primary w-auto lg:w-[158px] text-white rounded-2xl h-[54px] px-3 flex justify-center items-center font-outfit text-[.875rem] leading-[20.16px] font-normal'>Schedule</Button>
                </div>
            </Form>
        </div>
    </div>
  )
}

export default ScheduleFollowUpModal