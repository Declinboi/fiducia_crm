import React from 'react'

const TimeModal = () => {
    const content = [
        { 
            id: 1,
            name: '08:00'
        },
        { 
            id: 2,
            name: '08:30'
        },
        { 
            id: 3,
            name: '09:00'
        },
        { 
            id: 4,
            name: '09:30'
        },
        { 
            id: 5,
            name: '10:00'
        }
    ]
  return (
    <div className='w-full p-2 lg:p-3 lg:h-[314px] bg-white shadow-[0px_4px_8px_0px_rgba(0,0,0,0.04)] rounded-3xl border border-button-border-ash transition-all absolute mt-2 flex flex-col justify-start items-start gap-2 z-40'>
        
        {
            content.map((c) => (
                <div key={c.id} className='hover:bg-modal-bg w-full rounded-xl h-[50px] py-2 lg:py-4 px-2 lg:px-3 flex justify-start items-center gap-3 cursor-pointer'>
                    <p className='font-outfit font-normal text-[.875rem] leading-[17.64px] text-light-text'>{c.name}</p>
                </div>
            ))
        }

    </div>
  )
}

export default TimeModal