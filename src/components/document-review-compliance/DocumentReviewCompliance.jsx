import React, { useEffect, useRef, useState } from 'react'
import AwaitingLeadsTable from '../table/AwaitingLeadsTable'
import SelectField from '../select-field/SelectField'
import SearchField from '../search-field/SearchField'
import Card from '../card/Card'
import LeadDetailsHistoryTable from '../table/LeadDetailsHistoryTable'
import Input from '../input/Input'
import RangeDatePicker from '../date-pickers/RangeDatePicker'
import DocumentReviewComplianceTable from '../table/DocumentReviewComplianceTable'
const DocumentReviewCompliance = ({docCompliance, setDocCompliance}) => {
  const [search, setSearch] = useState("");
  
  const [dateRange, setDateRange] = useState([null, null]);
  const [startDate, endDate] = dateRange;
  const [open, setOpen] = useState(false);
  const datePickerRef = useRef(null); 

  useEffect(() => {
    function handleClickOutside(event) {
      if (datePickerRef.current && !datePickerRef.current.contains(event.target)) {
        setOpen(false);
      }
    }

    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);
    
  return (
    <Card className='bg-white shadow-md rounded-[21.6px] w-full xl:h-[610px] flex flex-col justify-start items-start gap-4 py-6 px-4'>
        <div className='w-full flex flex-col justify-start items-start gap-6'>
          <div className='flex justify-start items-center w-full gap-3 py-2 pr-1 pl-3'>
            <h1 className='leading-[24px] text-[1.5rem] font-medium text-light-text'>Document Review & Compliance</h1>
            <div className='flex justify-center items-center gap-2'>
              <div className='bg-light-text-two w-1 h-1 rounded-3xl'></div>
              <p className='text-light-text-two leading-[21px] font-outfit text-[.875rem] font-normal'>Approve/reject documents & update lead status</p>
            </div>
          </div>
            <DocumentReviewComplianceTable 
                docCompliance={docCompliance}
                setDocCompliance={setDocCompliance} 
            />
        </div>
    </Card>
  )
}

export default DocumentReviewCompliance
