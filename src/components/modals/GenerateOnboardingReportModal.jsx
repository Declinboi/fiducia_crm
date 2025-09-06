import React, { useEffect, useState } from 'react'
import * as motion from "motion/react-client"
import cancel from '../../assets/icons/cancel-icon.webp'
import { BsCheck2Circle } from 'react-icons/bs'
import Button from '../button/Button'
import CreateLeadModalLayout from './create-leads-modal/CreateLeadModalLayout'
import GenerateOnboardingReportTable from '../table/GenerateOnboardingReportTable'
import { onBoardingReview } from '../../constants/onBoardingReviews'

const GenerateOnboardingReportModal = ({ setIsOnboardingReport, setDownload }) => {
    const exportToCSV = () => {
        const headers = [
        "SN, Lead ID, Customer Name, Lead Type, Lead Priority, Relationship Manager, Start Date, Pending Task, Authorizer Status, Approval Date",
        ];

        const rows = onBoardingReview.map((lead, index) => [
        `${index + 1}`,
        lead.leadId,
        lead.customerName,
        lead.leadType,
        lead.leadPriority,
        lead.relManager,
        lead.startDate,
        lead.pendingTask,
        lead.authStatus,
        lead.approvalDate,
        ]);

        const csvContent =
        "data:text/csv;charset=utf-8," +
        headers.join("\n") +
        "\n" +
        rows.map((e) => e.join(",")).join("\n");

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "onboarding_report.csv");
            document.body.appendChild(link);
                link.click();
            document.body.removeChild(link);

        setDownload(true)
    };


    const exportToPDF = async () => {
        try {
            const { jsPDF } = await import("jspdf");
            const autoTable = (await import("jspdf-autotable")).default;

            const doc = new jsPDF();
            doc.text("Onboarding Report", 14, 10);

            const tableColumn = [
                "SN",
                "Lead ID",
                "Customer Name",
                "Lead Type",
                "Lead Priority",
                "Relationship Manager",
                "Start Date",
                "Pending Task",
                "Authorizer Status",
                "Approval Date",
            ];

            const tableRows = onBoardingReview.map((lead, index) => [
                `${index + 1}`,
                lead.leadId,
                lead.customerName,
                lead.leadType,
                lead.leadPriority,
                lead.relManager,
                lead.startDate,
                lead.pendingTask,
                lead.authStatus,
                lead.approvalDate,
            ]);

            autoTable(doc, { head: [tableColumn], body: tableRows, startY: 20 });

            doc.save("onboarding_report.pdf");
            setDownload(true);
        } catch (error) {
            console.error("Error generating PDF:", error);
        }
    };



  return (
   <CreateLeadModalLayout>
        <div className='flex justify-between items-center w-full'>
            <div className='flex justify-between items-center gap-6'>
                <h1 className='text-[1.5rem] font-medium text-light-text leading-[30.24px] font-outfit'>Onboarding Report</h1>
                <div className='flex justify-center items-center gap-1'>
                    <div className='w-2 h-2 rounded-[33.33px] bg-light-text-two'></div>
                    <p className='font-normal text-light-text-two font-outfit text-[.75rem]'>Preview</p>
                </div>
            </div>
            <Button onClick={() => setIsOnboardingReport(false)} className='w-[119px] h-[54px] py-[15px] px-[24px] rounded-2xl bg-white border-gray-nine flex justify-center items-center gap-3 font-outfit cursor-pointer'>
                <img width={24} height={24} src={cancel} alt="Cancel Icon" />
                <p className='text-[.75rem] font-medium leading-[17.64px] text-light-text'>Close</p>
            </Button>
        </div>
        
        <div className='w-full bg-white rounded-3xl h-full xl:h-[706px] px-5 py-4 flex flex-col justify-start items-start gap-8'>
            <div className='flex flex-col justify-start items-start w-full gap-3'>
                <div className='w-full flex flex-col lg:flex-row justify-start items-center'>
                    <h1 className='text-gray-ten w-[20%] xl:w-[18%] leading-6 font-outfit font-semibold text-[1rem]'>Onboarding Overview</h1>
                    <div className='w-full h-[1px] bg-button-border-ash'></div>
                </div>
                <div className='flex justify-center items-center text-light-text-two gap-4'>
                    <p>Last Updated</p>
                    <div className='flex justify-center items-center gap-2'>
                        <div className='w-1 h-1 rounded-3xl bg-light-text-two'></div>
                        <p>Date Here</p>
                    </div>
                </div>
            </div>

            <div className='w-full overflow-auto'>
            <GenerateOnboardingReportTable onBoardingReview={onBoardingReview} /> 
            </div>

            <div className='flex flex-col sm:flex-row justify-center items-center w-full pt-5 border-t border-button-border-ash'>
                <div className='flex justify-end items-end w-full gap-6'>
                    <Button onClick={exportToCSV} className='bg-blue-six h-[54px] rounded-2xl py-[15px] px-[64px] text-primary font-normal text-[.875rem] leading-[17.64px] flex justify-center items-center gap-2 cursor-pointer'>
                        <BsCheck2Circle size={22} />
                        <p>Download CSV</p>
                    </Button>
                    <Button onClick={exportToPDF} className='bg-primary h-[54px] rounded-2xl py-[15px] px-[64px] text-white font-normal text-[.875rem] leading-[17.64px] flex justify-center items-center gap-2 cursor-pointer'>
                        <BsCheck2Circle size={22} />
                        <p>Download PDF</p>
                    </Button>
                </div>
            </div>
        </div>
   </CreateLeadModalLayout>
  )
}

export default GenerateOnboardingReportModal