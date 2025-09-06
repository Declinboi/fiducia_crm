import React, { useEffect, useRef, useState } from 'react'
import AwaitingLeadsTable from '../table/AwaitingLeadsTable'
import SelectField from '../select-field/SelectField'
import SearchField from '../search-field/SearchField'
import Card from '../card/Card'
import LeadDetailsHistoryTable from '../table/LeadDetailsHistoryTable'
import Input from '../input/Input'
import NonComplianceCommentsTable from '../table/NonComplianceCommentsTable'
import RangeDatePicker from '../date-pickers/RangeDatePicker'

const NonComplianceCommentsFeedback = ({nonCompliance, setNonCompliance}) => {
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
    <Card className='bg-white shadow-md rounded-[21.6px] w-full xl:min-h-[610px] flex flex-col justify-start items-start gap-4 py-6 px-4'>
        <div className='w-full flex flex-col justify-start items-start gap-[17px]'>
          <div className='flex justify-start items-center w-full gap-3 py-2 pr-1 pl-3'>
            <h1 className='leading-[24px] text-[1.5rem] font-medium text-light-text'>Non-Compliance Comments & Feedback</h1>
            <div className='flex justify-center items-center gap-2'>
              <div className='bg-light-text-two w-1 h-1 rounded-3xl'></div>
              <p className='text-light-text-two leading-[21px] font-outfit text-[.875rem] font-normal'>Add & track comments for rejected documents</p>
            </div>
          </div>
          <div className='flex flex-col lg:flex-row justify-between items-center gap-4 px-1 w-full'>
            <div className='w-full lg:w-[515px]'>
              <SearchField
                // label="Username"
                type="text"
                name="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Quick search"
                // error={errors}
                required
              />
            </div>
            <RangeDatePicker
              parentClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-2xl h-[54px] px-3 w-full sm:w-[333px] bg-white outline-none placeholder:text-[.75rem] flex justify-between items-center gap-3'
              label='Assigned Date'
              dateClassName='text-primary flex justify-start items-center gap-2 relative text-[.75rem] w-full'
              dateRange={dateRange}
              setDateRange={setDateRange}
              startDate={startDate}
              endDate={endDate}
              open={open}
              setOpen={setOpen}
              datePickerRef={datePickerRef}
            />
            <div>
              <SelectField
                // label="Assigned RM"
                type="text"
                name="assignedRm"
                // value={formData.userName}
                // onChange={handleChange}
                // error={errors.userName}
                required
                labelClassName='text-gray-ten font-medium leading-[15.6px] text-[.75rem] font-outfit flex justify-center items-center gap-2'

                inputClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-2xl h-12 py-3 px-[11px] w-full md:w-[141px] flex justify-between items-center gap-2.5 cursor-pointer bg-white outline-none bg-gray-three border border-button-border-ash'
              />
            </div>
          </div>
            <NonComplianceCommentsTable 
              nonCompliance={nonCompliance}
              setNonCompliance={setNonCompliance} 
            />
        </div>
    </Card>
  )
}

export default NonComplianceCommentsFeedback
