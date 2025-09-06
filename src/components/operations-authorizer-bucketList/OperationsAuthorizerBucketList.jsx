import React, { useState } from 'react'
import OperationsAuthorizerBucketListTable from '../table/OperationsAuthorizerBucketListTable';
import Card from '../card/Card';
import SelectField from '../select-field/SelectField';
import CheckBox from '../checkbox/CheckBox';


const OperationsAuthorizerBucketList = ({setBucketListModal}) => {

    
  return (
    <Card className='bg-white rounded-[21.6px] w-full h-[610px] flex flex-col justify-start items-start gap-4 py-6 px-4'>
        <div className='w-full flex flex-col justify-start items-start gap-[17px]'>
          <div className='flex flex-col lg:flex-row justify-start items-start lg:items-center w-full gap-3 py-2 pr-1 pl-3'>
            <h1 className='leading-[30.24px] text-[1.5rem] font-medium text-light-text'>Operations Authorizer Bucket List</h1>
            <div className='flex justify-center items-center gap-2'>
              <div className='bg-light-text-two w-1 h-1 rounded-3xl'></div>
              <p className='text-light-text-two leading-[20.16px] font-outfit text-[1rem] font-normal'>View all leads assigned to the Operations Authorizer for action.</p>
            </div>
          </div>
          <div className='flex flex-col lg:flex-row justify-start items-center gap-4 px-1 w-full'>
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

                inputClassName='border border-gray-five text-[1rem] text-general-text leading-[20.16px] font-normal rounded-2xl h-[48px] py-3 px-[11px] w-full md:w-[141px] flex justify-between items-center gap-2.5 cursor-pointer bg-background outline-none bg-gray-three border border-button-border-ash'
              />
            </div>
          </div>
          <OperationsAuthorizerBucketListTable setBucketListModal={setBucketListModal} />
        </div>
    </Card>
  )
}

export default OperationsAuthorizerBucketList
