import { useState } from 'react'
// import CheckBox from '../checkbox/CheckBox'
import Button from '../button/Button';
// import { PiCalendarDots } from 'react-icons/pi';
import { RiArrowDownWideLine } from 'react-icons/ri';
import addSort from '../../assets/icons/addSort-icon.webp';
import { RxDragHandleDots2 } from 'react-icons/rx';
import { AnimatePresence } from 'motion/react';
import * as motion from "motion/react-client";
import TotalLeadsSortBy from './TotalLeadsSortBy';

const TotalLeadsFilterModal = () => {
    // const [checked, setChecked] = useState(false);  
    const [isSortByClicked, setIsSortByClicked] = useState(false); 
  return (
    <div className='w-full md:w-[320px] lg:w-[397px] p-3 lg:p-4 lg:h-[216px] bg-white shadow-[0px_4px_8px_0px_rgba(0,0,0,0.04)] rounded-3xl border border-button-border-ash transition-all absolute z-40 right-0 mt-2 flex flex-col justify-start items-start gap-8'>
        <div className='w-full text-right uppercase text-[.75rem] leading-[16.12px] text-light-text-two'>sort</div>
        <div className='w-full flex flex-col justify-center items-start gap-3'>

            {/* Ascending */}
            <div className='relative w-full'>
                <div className='w-full h-[48px] flex justify-center lg:gap-1 items-center relative'>
                    <RxDragHandleDots2 className='text-gray-seven' size={22}/>


                    <motion.button 
                        onClick={() => setIsSortByClicked(!isSortByClicked)}
                        whileTap={{ y: 1 }}
                        className='w-full border border-gray-five rounded-xl h-[48px] flex justify-start items-center'>
                            
                        <div className='rounded-tl-xl rounded-bl-xl bg-gray-six w-[60%] h-full px-2 lg:px-4 py-2 lg:py-3 border-r border-r-gray-five flex justify-between items-center gap-2 cursor-pointer'>
                            <div
                                className='w-full flex justify-between items-center gap-1 lg:gap-2 cursor-pointer relative'
                                
                            > 
                                <div className='flex justify-center items-center gap-1 lg:gap-2'>
                                    <img width={17.88} height={16.5} src={addSort} alt="Add Sort Icon" />
                                    <p className='text-light-text leading-6 font-normal text-[.75rem] font-outfit'>Lead ID</p>
                                </div>
                                <RiArrowDownWideLine className={`text-primary transition-all ${isSortByClicked ? 'rotate-[180deg]' : 'rotate-0'}`} size={21} />
                            </div>
                        </div>
                        

                        <div className='rounded-tr-xl rounded-br-xl w-[40%] h-full pr-1 lg:pr-2 pl-2 lg:pl-4 py-2 lg:py-3 flex justify-between items-center cursor-pointer'>
                            <p className='text-light-text-two leading-6 font-normal text-[.75rem] font-outfit'>Ascending</p>
                            <RiArrowDownWideLine className='text-primary' size={21} />
                        </div>
                    </motion.button>
                </div>

                <AnimatePresence initial={false}>
                    {isSortByClicked ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0 }}
                            key="box"
                        >
                            <TotalLeadsSortBy/>
                        </motion.div>
                    ) : null}
                </AnimatePresence>
            </div>



            {/* Nearest */}

            <div className='w-full h-[48px] flex justify-center lg:gap-1 items-center'>
                <RxDragHandleDots2 className='text-gray-seven' size={22}/>


                <div className='w-full border border-button-border-ash rounded-xl h-[48px] flex justify-start items-center'>
                    <Button className='rounded-tl-xl rounded-bl-xl bg-gray-six w-[60%] h-full px-2 lg:px-4 py-2 lg:py-3 border-r border-r-gray-five flex justify-between items-center gap-2 cursor-pointer'>
                        <div className='flex justify-center items-center gap-2'>
                            <img width={17.88} height={16.5} src={addSort} alt="Add Sort Icon" />
                            <p className='text-light-text leading-6 font-normal text-[.75rem] font-outfit'>Lead ID</p>
                        </div>
                        <RiArrowDownWideLine className='text-primary' size={21} />

                    </Button>

                    <Button className='rounded-tr-xl rounded-br-xl w-[40%] h-full pr-1 lg:pr-2 pl-2 lg:pl-4 py-2 lg:py-3 flex justify-between items-center cursor-pointer'>
                        <p className='text-light-text-two leading-6 font-normal text-[.75rem] font-outfit'>Nearest</p>
                        <RiArrowDownWideLine className='text-primary' size={21} />
                    </Button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default TotalLeadsFilterModal