import { AnimatePresence } from 'motion/react'
import React, { useState } from 'react'
import * as motion from "motion/react-client"
import Form from '../../form/Form'
import Input from '../../input/Input'
import Button from '../../button/Button'
import { LuPenLine } from 'react-icons/lu'
import cancel from '../../../assets/icons/cancel-icon.webp'
import { BsCheck2Circle } from 'react-icons/bs'
import CreateLeadModalLayout from './CreateLeadModalLayout'
import docUpload from '../../../assets/dashboard/modals/file-upload-icon.png';
import pattern from '../../../assets/dashboard/modals/pattern.webp';
import download from '../../../assets/icons/download-two-icon.webp';
import upload from '../../../assets/icons/upload-icon.webp';
import { RiDeleteBin6Line } from 'react-icons/ri'
import excel from '../../../assets/dashboard/modals/excel-icon.webp'


const BulkLeadModal = ({isBulkLead, setIsBulkLead}) => {
    const [isDragging, setIsDragging] = useState(false);
    const [fileName, setFileName] = useState("");
    const [fileSize, setFileSize] = useState("");
    const [extension, setExtension] = useState("");
    const [docIcon, setDocIcon] = useState(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      setFileName(files[0].name);
      console.log("Dropped file:", files[0]);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFileName(file.name);
      setFileSize(file.size);
      setExtension(file.type);

      switch(extension){
        case 'application/pdf':
            setDocIcon(excel)
            break;
        default:
            break;
      }

      console.log("Selected file:", file);
      console.log("extension", file.type)
    }
  };

  const triggerFileInput = () => {
    document.getElementById("fileInput").click();
  };
  return (
   <CreateLeadModalLayout>
        <div className='flex justify-between items-center w-full'>
            <h1 className='text-[1.5rem] font-medium text-light-text leading-[30.24px] font-outfit'>Bulk Lead Onboarding Details</h1>
            <Button onClick={() => setIsBulkLead(false)} className='w-[119px] h-[54px] py-[15px] px-[24px] rounded-2xl bg-white border-gray-nine flex justify-center items-center gap-3 font-outfit cursor-pointer'>
                <img width={24} height={24} src={cancel} alt="Cancel Icon" />
                <p className='text-[.75rem] font-medium leading-[17.64px] text-light-text'>Close</p>
            </Button>
        </div>
        <div className='w-full flex flex-col lg:flex-row justify-between items-start gap-10 h-full'>
            <div className='w-full lg:w-[16%] h-full flex flex-row xl:flex-col justify-start items-center xl:items-start gap-4'>
                <div className='text-primary leading-[21px] font-semibold text-[.875rem] font-outfit gap-4 flex justify-start items-center'>
                    <img width={24} height={24} src={upload} alt="Upload Icon" />
                    <p>Bulk Upload</p>
                </div>
                <div className='h-[2px] xl:h-[32px] w-[32px] xl:w-[2px] rounded-xl bg-blue-three my-1 xl:mx-1'></div>
                <div className='text-gray-eleven leading-[21px] font-light text-[.875rem] font-outfit gap-4 flex justify-center items-center'>
                    <div className='w-[13.33px] h-[13.33px] border border-gray-eleven rounded-3xl'></div>
                    <p>Validate upload</p>
                </div>
            </div>
            <div className='w-full xl:w-[84%] bg-white rounded-3xl h-full xl:h-[706px] px-5 py-4 flex flex-col justify-start items-start gap-8'>
                <div className='w-full flex justify-start items-center'>
                    <h1 className='text-gray-ten w-[30%] xl:w-[18%] leading-6 font-outfit font-semibold text-[1rem]'>Bulk Lead Upload</h1>
                    <div className='w-full h-[1px] bg-button-border-ash'></div>
                </div>
                <Form className='w-full flex flex-col justify-between items-start gap-8'>
                    <div className='w-full flex flex-col-reverse lg:flex-row justify-between items-start gap-8'>
                        <div className='flex flex-col justify-start items-start gap-6 w-full lg:w-[60%] xl:w-1/2'>
                        <div className='flex flex-col justify-start items-start gap-1'>
                            <div className={`w-full xl:w-[476px] h-[344px] border-[1.5px] border-gray-border-three border-dashed rounded-2xl ${
                                        isDragging ? "bg-blue-300" : "bg-blue-four"
                                    } pt-[67px] px-[130px] pb-[66.6px] flex justify-center items-center gap-3 transition-all`}
                                    onDragOver={handleDragOver}
                                    onDragLeave={handleDragLeave}
                                    onDrop={handleDrop}
                                    >
                                    <div className="flex flex-col text-center justify-center items-center gap-3 w-full">
                                        <div className='relative flex justify-center items-center'>
                                            <img src={pattern} className='w-1/2 xl:w-full' alt="Pattern" />
                                            <img className='absolute w-1/2 xl:w-full' src={docUpload} alt="Document Upload Icon" />
                                        </div>
                                        {/* <img className='object-cover' width={176} height={162.39} src={docUpload} alt="Document Upload" /> */}
                                        <div className="text-gray-thirteen font-medium font-outfit text-[.875rem] leading-8 flex justify-center items-center gap-1">
                                            Drag your files here or{" "}
                                            <span className="text-primary underline cursor-pointer" onClick={triggerFileInput}>
                                                choose file
                                            </span>
                                        <input
                                            id="fileInput"
                                            type="file"
                                            // accept='.xls .docx'
                                            className="hidden"
                                            onChange={handleFileChange}
                                        />
                                        </div>
                                    </div>
                                    </div>
                                <div className='w-full flex justify-between items-center gap-3'>
                                    <p className='font-outfit font-normal text-[.75rem] leading-5 text-gray-twelve'>Formats: XLS, XLSX & PDF</p>
                                    <p className='font-outfit font-normal text-[.75rem] leading-5 text-gray-twelve'>Max size: 23mb</p>
                                </div>
                            </div>
                            <Button className='px-6 h-[84px] flex justify-between items-center gap-[8px] rounded-2xl border border-blue-border bg-blue-five w-full'>
                                <p className='font-medium font-outfit text-[.875rem] leading-6 text-primary underline'>Download sample payment file</p>
                                <img width={24} height={24} src={download} alt="Download Icon" />
                            </Button>
                        </div>
                        {fileName && fileSize ? (
                                        
                            <div className='w-full lg:w-[40%] xl:w-1/2 flex flex-col justify-start items-start gap-4'>
                                <div className='w-full flex justify-between items-center gap-4'>
                                    <div className='flex justify-start items-center gap-3'>
                                       
                                        <div className='flex justify-center items-center w-[42px] h-[42px] rounded-lg border border-green-border bg-green-four'>
                                            <img width={22} height={22} src={excel} alt="Excel Icon" />
                                        </div>
                                        <div className='flex flex-col justify-center items-start gap-0.5'>
                                            <p className='text-black font-normal font-outfit leading-5'>{fileName}</p>
                                            <p className='text-gray-eleven font-normal font-outfit text-[.625rem] leading-5'>1.4mb</p>
                                        </div>
                                    </div>
                                    <RiDeleteBin6Line size={22} className='text-primary cursor-pointer'/>
                                </div>
                                <div className='w-full flex justify-between items-center gap-3'>
                                    <div className='bg-gray-fourteen w-full lg:w-[402px] h-[9px] rounded-[123px] relative'>
                                        <div className='absolute bg-primary w-[35%] rounded-[123px] h-full'></div>
                                    </div>
                                    <p className='text-gray-fifteen font-medium text-[.625rem] leading-5 font-outfit'>35%</p>
                                </div>
                            </div>
                        ) : (
                            <>
                            
                            </>
                        )}
                    </div>
                    <div className='flex justify-end items-end w-full pt-5 border-t border-button-border-ash'>
                        <Button className='bg-primary w-full md:w-[335px] h-[54px] rounded-2xl py-[15px] px-[54px] text-white font-normal text-[.875rem] leading-[17.64px] flex justify-center items-center gap-2'>
                            <BsCheck2Circle size={22} />
                            <p>Check uploaded transactions</p>
                        </Button>
                    </div>
                </Form>
            </div>
        </div>
   </CreateLeadModalLayout>
  )
}

export default BulkLeadModal