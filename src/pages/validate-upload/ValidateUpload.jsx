import React, { useEffect, useState } from 'react'
import TopBar from '../../components/topbar/TopBar';
import { Link } from 'react-router-dom';
import arrowRight from '../../assets/icons/right-icon.webp';
import Card from '../../components/card/Card';
import arrowUp from '../../assets/icons/arrow-up-icon.webp';
import SearchField from '../../components/search-field/SearchField';
import * as motion from "motion/react-client";
import filter from '../../assets/icons/filter-icon.webp';
import sort from '../../assets/icons/sort-icon.webp';
import TotalLeadsTable from '../../components/table/TotalLeadsTable';
// import Button from '../../components/button/Button'
import download from '../../assets/icons/download-icon.webp';
import { AnimatePresence } from 'motion/react';
import TotalLeadsFilterModal from '../../components/modals/TotalLeadsFilterModal';
import TotalLeadsSortModal from '../../components/modals/TotalLeadsSortModal';
import Button from '../../components/button/Button';
import ValidateLeadsTable from '../../components/table/ValidateLeadsTable';
import { BsCheck2Circle } from 'react-icons/bs';
import InvalidEntriesModal from '../../components/modals/InvalidEntriesModal';
import MissingEntriesModal from '../../components/modals/MissingEntriesModal';


const ValidateUpload = () => {
  const [search, setSearch] = useState('');
    const [animate, setAnimate] = useState(false);
    const [isFilterVisible, setIsFilterVisible] = useState(false);
    const [isSortVisible, setIsSortVisible] = useState(false);


    const [isInvalidEntries, setIsInvalidEntries] = useState(false);
    const [isMissingEntries, setIsMissingEntries] = useState(false);
  
  
    useEffect(() => {
      setAnimate(true);
    }, [])

  return (
    <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={animate ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className='w-full min-h-screen flex flex-col justify-start items-start gap-12 pb-[200px] md:pb-[180px] lg:pb-[90px]'
    >
      <div className='flex flex-col gap-10 w-full'>

        {/* TopBar */}

        <TopBar/>


        {/* Invalid Entries Modal */}

        <AnimatePresence initial={false}>
            {isInvalidEntries ? (
                <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0 }}
                    key="box"
                    className='fixed w-full left-0 top-0 right-0 bg-light-text/75 z-50 text-white p-10 lg:p-18 h-full overflow-auto'
                >
                <InvalidEntriesModal isInvalidEntries={isInvalidEntries} setIsInvalidEntries={setIsInvalidEntries} />
                </motion.div>
            ) : null}
        </AnimatePresence>



        {/* Missing Entries Modal */}

        <AnimatePresence initial={false}>
            {isMissingEntries ? (
                <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0 }}
                    key="box"
                    className='fixed w-full left-0 top-0 right-0 bg-light-text/75 z-50 text-white p-10 lg:p-18 h-full overflow-auto'
                >
                <MissingEntriesModal setIsMissingEntries={setIsMissingEntries} />
                </motion.div>
            ) : null}
        </AnimatePresence>


        

        <div className='w-full flex flex-col justify-center items-start gap-8'>
            <Link to={`/dashboard`} className='flex justify-start items-center gap-5'>
                <img width={5.5} height={5.5} src={arrowRight} alt="Arrow Right" />
                <p className='leading-6 font-normal text-[.75rem] text-gray-four'>Back to dashboard</p>
            </Link>


            <div className='w-full flex flex-col justify-center items-start gap-6'>
                <div className='w-full flex flex-col lg:flex-row justify-start items-start lg:items-end gap-4'>
                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 justify-items-center place-items-center gap-4'>
                        <Card className={`w-full xl:w-[269px] bg-white rounded-3xl sm:h-[130px] px-6 py-8 flex flex-col justify-between items-start shadow-[0px_4px_8px_0px_rgba(0,0,0,0.03)] gap-4`}>
                            <div className='w-full flex justify-between items-center gap-5'>
                                <p className='text-light-text leading-[17.64px] font-medium font-outfit text-[.875rem]'>Invalid User Information</p>
                            </div>
                            <h1 className='leading-[30.24px] text-[1.5rem] font-bold text-light-text font-jakarta'>0</h1>
                            {/* <div className='flex flex-col justify-center items-start gap-2'>
                                <h1 className='text-light-text leading-[30.24px] font-bold text-2xl'>56,000</h1>
                                <div className='gap-2 flex justify-center items-center'>
                                <div className={`w-[69px] h-7 bg-green-two border text-green-three border-green-border'} rounded-[10px] py-1 px-1.5 text-[.625rem] leading-[12.6px] font-semibold flex justify-center items-center gap-2`}>
                                    <img width={5.25} height={10.5} src={arrowUp} alt="Arrow Up Icon" />
                                    10.90%
                                </div>
                                <p className='text-[.875rem] font-normal font-outfit leading-[17.64px] text-gray'>from last month</p>
                                </div>
                            </div> */}
                        </Card>

                        <Card className={`w-full xl:w-[269px] bg-white rounded-3xl sm:h-[130px] px-6 py-8 flex flex-col justify-between items-start gap-4`}>
                            <div className='w-full flex justify-between items-center gap-5'>
                                <p className='text-light-text leading-[17.64px] font-medium font-outfit text-[.875rem]'>Successful Upload Entries</p>
                            </div>
                            <h1 className='leading-[30.24px] text-[1.5rem] font-bold text-good font-jakarta'>44</h1>
                            {/* <div className='flex flex-col justify-center items-start gap-2'>
                                <h1 className='text-light-text leading-[30.24px] font-bold text-2xl'>56,000</h1>
                                <div className='gap-2 flex justify-center items-center'>
                                <div className={`w-[69px] h-7 bg-green-two border text-green-three border-green-border'} rounded-[10px] py-1 px-1.5 text-[.625rem] leading-[12.6px] font-semibold flex justify-center items-center gap-2`}>
                                    <img width={5.25} height={10.5} src={arrowUp} alt="Arrow Up Icon" />
                                    10.90%
                                </div>
                                <p className='text-[.875rem] font-normal font-outfit leading-[17.64px] text-gray'>from last month</p>
                                </div>
                            </div> */}
                        </Card>

                        <Card className={`w-full xl:w-[269px] bg-white rounded-3xl sm:h-[130px] px-6 py-8 flex flex-col justify-between items-start gap-4`}>
                            <div className='w-full flex justify-between items-center gap-5'>
                                <p className='text-light-text leading-[17.64px] font-medium font-outfit text-[.875rem]'>Failed Records</p>
                            </div>
                            <h1 className='leading-[30.24px] text-[1.5rem] font-bold text-red-text font-jakarta'>02</h1>
                            {/* <div className='flex flex-col justify-center items-start gap-2'>
                                <h1 className='text-light-text leading-[30.24px] font-bold text-2xl'>56,000</h1>
                                <div className='gap-2 flex justify-center items-center'>
                                <div className={`w-[69px] h-7 bg-green-two border text-green-three border-green-border'} rounded-[10px] py-1 px-1.5 text-[.625rem] leading-[12.6px] font-semibold flex justify-center items-center gap-2`}>
                                    <img width={5.25} height={10.5} src={arrowUp} alt="Arrow Up Icon" />
                                    10.90%
                                </div>
                                <p className='text-[.875rem] font-normal font-outfit leading-[17.64px] text-gray'>from last month</p>
                                </div>
                            </div> */}
                        </Card>
                    </div>
                    <Button className='w-[256px] h-[54px] border-gray-border-five bg-white text-light-text font-medium text-[.875rem] font-outfit leading-[17.64px] gap-3 flex justify-center items-center rounded-2xl'>
                        <img width={18} height={18} src={download} alt="Download Icon" />
                        Download error log
                    </Button>
                </div>


                <Card className={`w-full bg-white rounded-3xl xl:h-[575px] p-4 lg:p-6 flex flex-col justify-start items-start gap-6`}>
                    <div className='flex flex-col sm:flex-row justify-between items-center gap-3 w-full'>
                        
                        <SearchField
                            // label="Username"
                            type="text"
                            name="search"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search"
                            className='w-full xl:w-[586px]'
                            required
                        />


                        <div className='relative w-full xl:w-auto'>
                            <motion.button
                                className='border border-button-border-ash bg-gray-three w-full xl:w-[239px] h-[48px] rounded-2xl px-4 py-3 flex justify-start items-center gap-2 font-outfit leading-6 font-normal text-[.75rem] text-light-text cursor-pointer'
                                onClick={() => setIsFilterVisible(!isFilterVisible)}
                                whileTap={{ y: 1 }}
                            > 
                                <img width={22} height={22} src={sort} alt="Sort Icon" />
                                <p>Sort</p>
                            </motion.button>

                            <AnimatePresence initial={false}>
                                {isFilterVisible ? (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0 }}
                                        key="box"
                                    >
                                        <TotalLeadsSortModal/>
                                    </motion.div>
                                ) : null}
                            </AnimatePresence>
                        </div>


                        <div className='relative w-full xl:w-auto'>
                            <motion.button
                                className='border border-button-border-ash bg-gray-three w-full xl:w-[239px] h-[48px] rounded-2xl px-4 py-3 flex justify-start items-center gap-2 font-outfit leading-6 font-normal text-[.75rem] text-light-text cursor-pointer'
                                onClick={() => setIsSortVisible(!isSortVisible)}
                                whileTap={{ y: 1 }}
                            >
                    
                                <img width={22} height={22} src={filter} alt="Filter Icon" />
                                <p>Filters</p>
                            </motion.button>

                            <AnimatePresence initial={false}>
                                {isSortVisible ? (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0 }}
                                        key="box"
                                    >
                                        <TotalLeadsFilterModal/>
                                    </motion.div>
                                ) : null}
                            </AnimatePresence>
                        </div>
                    </div>
                    <ValidateLeadsTable isInvalidEntries={isInvalidEntries} setIsInvalidEntries={setIsInvalidEntries} isMissingEntries={isMissingEntries} setIsMissingEntries={setIsMissingEntries} />
                </Card>
            </div>
        </div>
        <div className='w-ful flex justify-end items-end'>
            <Button className='bg-primary leading-[17.64px] font-normal text-[.875rem] font-outfit text-white w-[269px] h-[54px] rounded-2xl flex justify-center items-center gap-2'>
                <BsCheck2Circle size={22} />
                Submit
            </Button>
        </div>
      </div>
    </motion.div>
  )
}

export default ValidateUpload