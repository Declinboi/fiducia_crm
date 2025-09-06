import React from 'react'
import user from '../../assets/icons/user-icon.webp';
import { useLocation } from 'react-router-dom';

const SelectLeadsModal = () => {
    const content = [
        {
            id: 1,
            name: 'John Dumelo'
        },
        {
            id: 2,
            name: 'Francis Duru'
        },
        {
            id: 3,
            name: 'Emeka Essien'
        },
        {
            id: 4,
            name: 'Isiah Johnson'
        },
        {
            id: 5,
            name: 'Eyo Lawal'
        },
    ]

    const path = useLocation();

  return (
    <>
        {
            path.pathname.includes['/dashboard/validate-upload'] ? (
                <div className='w-[269px] px-3 py-4 h-[314px] bg-white shadow-[0px_4px_8px_0px_rgba(0,0,0,0.04)] rounded-3xl border border-button-border-ash transition-all absolute top-0 z-50 mt-10 flex flex-col justify-start items-start gap-2'>
                    {
                        content.map((c) => (
                            <div key={c.id} className='bg-modal-hover w-full rounded-xl h-[50px] p-4 flex justify-between items-center gap-3 cursor-pointer'>
                                <p className='font-outfit font-normal text-[.875rem] leading-[17.64px] text-light-text'>{c.name}</p>
                                <div className='w-[24px] h-[24px] flex justify-center items-center bg-gray-seventeen rounded-3xl'>
                                    <img width={14} height={14} src={user} alt="User Icon" />
                                </div>
                            </div>
                        ))
                    }
                </div>
            ) : (
                <div className='w-[269px] p-3 h-[314px] bg-white shadow-[0px_4px_8px_0px_rgba(0,0,0,0.04)] rounded-3xl border border-button-border-ash transition-all absolute right-[5%] z-50 mr-4 flex flex-col justify-start items-start gap-2'>
                    {
                        content.map((c) => (
                            <div key={c.id} className='bg-modal-hover w-full rounded-xl h-[50px] p-4 flex justify-between items-center gap-3 cursor-pointer'>
                                <p className='font-outfit font-normal text-[.875rem] leading-[17.64px] text-light-text'>{c.name}</p>
                                <div className='w-[24px] h-[24px] flex justify-center items-center bg-gray-seventeen rounded-3xl'>
                                    <img width={14} height={14} src={user} alt="User Icon" />
                                </div>
                            </div>
                        ))
                    }
                </div>
            )
        }
    </>
  )
}

export default SelectLeadsModal