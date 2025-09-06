import React from 'react'
import excel from '../../assets/dashboard/modals/excel-icon.webp';
import pdf from '../../assets/dashboard/modals/pdf-icon.webp';

const RegisterAsOptions = ({currentOption, setCurrentOption, setRegisterAs}) => {
    const content = [
        {
            id: 1,
            name: 'Supplier'
        },
        {
            id: 2,
            name: 'Buyer'
        },
        {
            id: 3,
            name: 'Financier'
        }
    ]
  return (
    <div className='w-full py-6 px-4.5 h-[214px] bg-white shadow-[0px_4px_8px_0px_rgba(0,0,0,0.04)] rounded-3xl border border-button-border-ash transition-all absolute z-50  flex flex-col justify-start items-start gap-2.5'>
            {
                content.map((c) => (
                    <div 
                        onClick={() => {
                            setCurrentOption(c.name)
                            setRegisterAs(false);
                        }} 
                        key={c.id} 
                        className='hover:bg-modal-hover w-full rounded-xl h-[50px] py-4 px-5 flex justify-start items-center gap-3 cursor-pointer'
                    >
                        <p className='font-outfit font-normal text-[.875rem] leading-[17.64px] text-light-text'>{c.name}</p>
                    </div>
                ))
            }
    </div>
  )
}

export default RegisterAsOptions