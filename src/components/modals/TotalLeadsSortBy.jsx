import React from 'react'

const TotalLeadsSortBy = () => {
    const content = [
        { 
            id: 1,
            name: 'Lead ID'
        },
        { 
            id: 2,
            name: 'Lead name'
        },
        { 
            id: 3,
            name: 'Lead status'
        },
        { 
            id: 4,
            name: 'Lead priority'
        },
        { 
            id: 5,
            name: 'Created date'
        },
        { 
            id: 6,
            name: 'Follow up date'
        },
        { 
            id: 7,
            name: 'Operations inputter'
        }

    ]
  return (
    <div className='w-full lg:w-[397px] p-2 lg:p-3 lg:h-[446px] bg-white shadow-[0px_4px_8px_0px_rgba(0,0,0,0.04)] rounded-3xl border border-button-border-ash transition-all absolute mt-3 right-0 flex flex-col justify-start items-start gap-2 z-40'>
        
        {
            content.map((c) => (
                <div key={c.id} className='hover:bg-modal-hover w-full rounded-xl h-[50px] py-2 lg:py-4 px-2 lg:px-3 flex justify-start items-center gap-3 cursor-pointer'>
                    <p className='font-outfit font-normal text-[.875rem] leading-[17.64px] text-light-text'>{c.name}</p>
                </div>
            ))
        }

    </div>
  )
}

export default TotalLeadsSortBy