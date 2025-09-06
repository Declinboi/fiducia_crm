import React, { useState } from 'react'
// import OperationsAuthorizerBucketListTable from '../components/table/OperationsAuthorizerBucketListTable';
// import Card from '../card/Card';
// import SelectField from '../select-field/SelectField';
// import CheckBox from '../checkbox/CheckBox';
import Card from './card/Card';
import SelectField from './select-field/SelectField';
import LegalBucketListTable from './table/LegalBucketListTable';


const LegalBucketList = ({setBucketListModal}) => {

    
  return (
    <Card className='bg-white rounded-[21.6px] w-full h-[610px] flex flex-col justify-start items-start gap-4 py-6 px-4'>
        <div className='w-full flex flex-col justify-start items-start gap-[17px]'>
          <div className='flex flex-col lg:flex-row justify-start items-start lg:items-center w-full gap-3 py-2 pr-1 pl-3'>
            <h1 className='leading-[30.24px] text-[1.5rem] font-medium text-light-text'>Legal Tasks Bucket List</h1>
            <div className='flex justify-center items-center gap-2'>
              <div className='bg-light-text-two w-1 h-1 rounded-3xl'></div>
              <p className='text-light-text-two leading-[20.16px] font-outfit text-[1rem] font-normal'>View full lead information & workflow history</p>
            </div>
          </div>
          <LegalBucketListTable setBucketListModal={setBucketListModal} />
        </div>
    </Card>
  )
}

export default LegalBucketList
