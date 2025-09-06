import React, { useState } from 'react'
import AwaitingLeadsTable from '../table/AwaitingLeadsTable'
import SelectField from '../select-field/SelectField'
import SearchField from '../search-field/SearchField'
import Card from '../card/Card'
import OnboardedLeadsTable from '../table/OnboardedLeadsTable'
import CheckBox from '../checkbox/CheckBox'

const OnboardedLeads = () => {
    const [search, setSearch] = useState("");
    const [checked, setChecked] = useState(false);
    
  return (
    <Card className='bg-white border border-gray-ninteen rounded-[21.6px] w-full h-[610px] flex flex-col justify-start items-start gap-4 py-6 px-4'>
        <div className='w-full flex flex-col justify-start items-start gap-[17px]'>
          <div className='flex justify-start items-center w-full gap-3 py-2 pr-1 pl-3'>
            <h1 className='leading-[30.24px] text-[1.5rem] font-medium text-light-text'>Onboarded  Leads</h1>
            <div className='flex justify-center items-center gap-2'>
              <div className='bg-light-text-two w-1 h-1 rounded-3xl'></div>
              <p className='text-light-text-two leading-[20.16px] font-outfit text-[1rem] font-normal'>View and manage onboarded leads, add new leads and export data</p>
            </div>
          </div>
          <div className='flex flex-col lg:flex-row justify-between items-center gap-2 px-1 w-full'>
            {/* <div className='flex justify-start items-center gap-2'>
                <CheckBox className={`w-6 h-6 flex justify-center items-center rounded-[9px] border-2 transition-all ${checked ? 'bg-primary border-primary' : "bg-background border-gray-thirteen"}`} checked={checked} setChecked={setChecked} />
                <p className='font-normal leading-[17.64px] text-remember-me text-[.875rem]'>Bulk Update Leads</p>
            </div> */}
            <div className='w-full xl:w-[288px]'>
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

                inputClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-2xl h-12 py-3 px-[11px] w-full xl:w-[171px] flex justify-between items-center gap-2.5 cursor-pointer bg-white outline-none bg-background border border-button-border-ash'
              />
            </div>
          </div>
          <OnboardedLeadsTable/>
        </div>
    </Card>
  )
}

export default OnboardedLeads
