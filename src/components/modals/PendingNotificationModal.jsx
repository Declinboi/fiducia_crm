import React, { useState } from 'react'
import Card from '../card/Card'
import { HiMiniXMark } from 'react-icons/hi2'
import { PiSortAscending } from 'react-icons/pi'
import CheckBox from '../checkbox/CheckBox'
import { AnimatePresence } from 'motion/react'
import * as motion from "motion/react-client";
import NotificationDetails from './NotificationDetails'

const PendingNotificationModal = ({setNotification, clickedIndex, setClickedIndex}) => {
    const title = 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Saepe sunt qui beatae itaque, ipsum, minima cupiditate rem similique ex iusto voluptatum accusantium, eaque velit quod? Molestias delectus illum eum aperiam.';

  return (
    <Card className='bg-white border border-gray-ninteen rounded-tl-xl rounded-bl-xl w-[75%] lg:w-[442px] xl:h-[977px] flex flex-col justify-start items-start gap-[21px] p-3 xl:py-6 xl:px-4 overflow-y-auto absolute top-[93px] right-0 mb-6'>
        <div className='flex justify-between items-center w-full gap-3 border-b border-gray-border-two'>
            <h1 className='font-outfit font-medium leading-9 text-[1.5rem] text-light-text'>Pending Notifications</h1>
            <div onClick={() => setNotification(false)} className='cursor-pointer w-8 h-8 rounded-xl bg-gray-background-two flex justify-center items-center'>
                <HiMiniXMark className='text-black text-[1.5rem]'/>
            </div>
        </div>
        <div className='px-3 w-full lg:w-[239px] h-[56px] rounded-2xl border border-button-border-ash bg-gray-three flex justify-start items-center gap-2'>
            <PiSortAscending className='text-[1.5rem] text-light-text'/>
            <p className='text-light-text font-outfit font-normal leading-6 text-[.75rem]'>Unread</p>
        </div>
        {Array.from({ length: 7 }).map((_, index) => {
            const isClicked = clickedIndex === index;
            return (
                <div key={index} className="relative w-full">
                    <AnimatePresence>
                        {isClicked && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0 }}
                                key={`notification-${index}`}
                            >
                                <NotificationDetails setClicked={() => setClickedIndex(null)} />
                            </motion.div>
                        )}
                    </AnimatePresence>
                    <motion.button
                        onClick={() => setClickedIndex(isClicked ? null : index)}
                        className={`border-b cursor-pointer w-full flex rounded-xl flex-col lg:flex-row justify-center items-center gap-4 py-6 
                        ${isClicked ? "bg-blue-six border-blue-six" : "border-gray-border-two"}`}
                        whileTap={{ y: 1 }}
                    >
                        <CheckBox 
                            className={`w-6 h-6 flex justify-center items-center rounded-[9px] border-2 transition-all
                            ${isClicked ? "bg-primary  border-primary"  : "bg-gray-background-two border-[.75px] border-gray-border-two"}`} 
                            checked={isClicked}
                            setChecked={() => setClickedIndex(isClicked ? null : index)}
                        />
                        <p className="font-outfit text-[.875rem] leading-[21px] font-normal text-light-text-two">
                            {title.length > 100 ? title.substring(0, 100) + '...' : title}
                        </p>
                    </motion.button>
                </div>
            );
        })}
    </Card>
  )
}

export default PendingNotificationModal