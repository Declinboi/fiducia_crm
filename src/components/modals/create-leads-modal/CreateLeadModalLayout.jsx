import React from 'react'

const CreateLeadModalLayout = ({children}) => {
  return (
   <div className='flex flex-col justify-start items-start w-full xl:h-[852px] py-7 px-5 xl:px-10 relative z-50 rounded-3xl bg-gray-eight gap-7'>
        {children}
   </div>
  )
}

export default CreateLeadModalLayout