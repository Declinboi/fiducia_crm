import React, { useState } from 'react'
import Form from '../../form/Form'
import SelectField from '../../select-field/SelectField'
import Input from '../../input/Input'
import Button from '../../button/Button'
import { BsCheck2Circle } from 'react-icons/bs'
import { FiFileText, FiPlus } from "react-icons/fi";
import { RiDeleteBin7Line } from "react-icons/ri";
import FileField from '../../file-field/FileField'
import CheckBox from '../../checkbox/CheckBox'
import TextArea from '../../text-area/TextArea'


const SummaryAndPreview = ({ setNewLead, setIsSubmitted }) => {
    const content = [
        {
            id: 1,
            name: 'Basic Details'
        },
        {
            id: 2,
            name: 'Contact Person'
        },
        {
            id: 3,
            name: 'Beneficiary Owner'
        },
        {
            id: 4,
            name: 'Bank Account'
        },
        {
            id: 5,
            name: 'Virtual Account'
        },
        {
            id: 6,
            name: 'User Manager'
        }
    ]

    const status = [
        {
            id: 1,
            name: 'Complete'
        },
        {
            id: 2,
            name: 'Incomplete'
        },
        {
            id: 3,
            name: 'Complete'
        },
        {
            id: 4,
            name: 'Complete'
        },
        {
            id: 5,
            name: 'Complete'
        },
        {
            id: 6,
            name: 'Complete'
        },
    ]

  return (
    <div className='w-full bg-white rounded-3xl h-full xl:h-[718px] p-5 flex flex-col justify-start items-start gap-8'>
        
        <h1 className='text-active leading-6 font-outfit font-semibold text-[1rem]'>Lead Summary & Preview</h1>

        <div className='overflow-auto w-full flex flex-col justify-between items-start gap-8 h-full'>
            <div className='w-full flex flex-col lg:flex-row justify-center items-start gap-10 px-3'>
                <div className='flex flex-col justify-start items-start gap-2 w-full xl:w-[30%]'>
                    <p className='text-title font-outfit font-medium leading-[15.6px] text-[.75rem]'>Details Category</p>

                    {
                        content.map((c) => (
                            <div key={c.id} className='bg-gray-border-two border border-white rounded-3xl h-[56px] w-full px-6 py-4 gap-3 text-active leading-[15.6px] font-medium font-outfit text-[.75rem] flex justify-start items-center'>
                                <FiFileText className='text-gray-thirteen' size={18}/>
                                <p>{c.name}</p>
                            </div>
                        ))
                    }
                </div>     
                
                <div className='grid grid-cols-3 md:grid-cols-4 justify-items-center place-items-center gap-6 w-full xl:w-[70%] h-full'>
                    <div className='flex flex-col justify-start items-start gap-2 h-full'>
                        <p className='text-title font-outfit font-medium leading-[15.6px] text-[.75rem]'>Documents Status</p>

                        {
                            status.map((s) => (
                                <div key={s.id} className='py-2.5 flex flex-col justify-center items-center h-full gap-2'>
                                    <div className={`flex justify-center items-center gap-2 ${s.name === 'Complete' ? 'bg-green-two' : 'bg-red-status'} rounded-2xl py-1 px-3`}>
                                        <div className={`rounded-3xl ${s.name === 'Complete' ? 'bg-good' : 'bg-red-text'} w-2 h-2`}></div>
                                        <p className={`font-bold ${s.name === 'Complete' ? 'text-good' : 'text-red-text'} leading-4 font-outfit text-[.75rem]`}>{s.name}</p>
                                    </div>
                                </div>
                            ))
                        }



                    </div>


                    <div className='flex flex-col justify-start items-start gap-2 h-full'>
                        <p className='text-title font-outfit font-medium leading-[15.6px] text-[.75rem]'>Legal Status</p>
                            {
                                Array.from({length: 6}).map((_, index) => (
                                    <div key={index} className='py-2.5 flex flex-col justify-center items-center h-full gap-2'>
                                        <div  className='flex justify-center items-center gap-2 bg-blue-six rounded-2xl py-1 px-3'>
                                            <div className='rounded-3xl bg-button-inactive w-2 h-2'></div>
                                            <p className='font-bold leading-4 font-outfit text-[.75rem] text-button-inactive'>Not submitted</p>
                                        </div>
                                    </div>
                                ))
                            }
                    </div>


                    <div className='flex flex-col justify-start items-start gap-2 h-full'>
                        <p className='text-title font-outfit font-medium leading-[15.6px] text-[.75rem]'>Compliance Status</p>
                            {
                                Array.from({length: 6}).map((_, index) => (
                                    <div key={index} className='py-2.5 flex flex-col justify-center items-center h-full gap-2'>
                                        <div  className='flex justify-center items-center gap-2 bg-blue-six rounded-2xl py-1 px-3'>
                                            <div className='rounded-3xl bg-button-inactive w-2 h-2'></div>
                                            <p className='font-bold leading-4 font-outfit text-[.75rem] text-button-inactive'>Not submitted</p>
                                        </div>
                                    </div>
                                ))
                            }
                    </div>


                    <div className='flex flex-col justify-start items-start gap-2 h-full'>
                        <p className='text-title font-outfit font-medium leading-[15.6px] text-[.75rem]'>Authoriser Status</p>
                            {
                                Array.from({length: 6}).map((_, index) => (
                                    <div key={index} className='py-2.5 flex flex-col justify-center items-center h-full gap-2'>
                                        <div  className='flex justify-center items-center gap-2 bg-blue-six rounded-2xl py-1 px-3'>
                                            <div className='rounded-3xl bg-button-inactive w-2 h-2'></div>
                                            <p className='font-bold leading-4 font-outfit text-[.75rem] text-button-inactive'>Not submitted</p>
                                        </div>
                                    </div>
                                ))
                            }
                    </div>
                </div>

            </div>
            <div className='flex justify-end items-end w-full pt-5 border-t border-button-border-ash'>
                <Button onClick={() => {
                    setNewLead(false)
                    setIsSubmitted(true)
                }} className='bg-primary w-full md:w-[269px] h-[54px] rounded-2xl py-[15px] px-[54px] text-white font-normal text-[.875rem] leading-[17.64px] flex justify-center items-center gap-2'>
                    <BsCheck2Circle size={22} />
                    <p>Save and Proceed</p>
                </Button>
            </div>
        </div>
    </div>
  )
}

export default SummaryAndPreview