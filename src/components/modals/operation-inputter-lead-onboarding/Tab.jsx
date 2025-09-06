import React from 'react'
import { LuPenLine } from 'react-icons/lu'
import Button from '../../button/Button'

const Tab = ({currentTab, setCurrentTab}) => {
    const content = [
        {
            id: 1,
            name: 'Basic Details',
            notDone: (
                <LuPenLine className='text-[1.125rem]'/>            ),
            done: (
                <div className='w-[13.33px] h-[13.33px] border border-gray-eleven rounded-3xl'></div>
            ),
        },
        {
            id: 2,
            name: 'Contact Person Details',
            notDone: (
                <LuPenLine className='text-[1.125rem]'/>            ),
            done: (
                <div className='w-[13.33px] h-[13.33px] border border-gray-eleven rounded-3xl'></div>
            ),
        },
        {
            id: 3,
            name: 'Beneficiary Owner Details',
            notDone: (
                <LuPenLine className='text-[1.125rem]'/>            ),
            done: (
                <div className='w-[13.33px] h-[13.33px] border border-gray-eleven rounded-3xl'></div>
            ),
        },
        {
            id: 4,
            name: 'Bank Account Details',
            notDone: (
                <LuPenLine className='text-[1.125rem]'/>            ),
            done: (
                <div className='w-[13.33px] h-[13.33px] border border-gray-eleven rounded-3xl'></div>
            ),
        },
        {
            id: 5,
            name: 'Virtual Account Details',
            notDone: (
                <LuPenLine className='text-[1.125rem]'/>            ),
            done: (
                <div className='w-[13.33px] h-[13.33px] border border-gray-eleven rounded-3xl'></div>
            ),
        },
        {
            id: 6,
            name: 'User Manager Details',
            notDone: (
                <LuPenLine className='text-[1.125rem]'/>            ),
            done: (
                <div className='w-[13.33px] h-[13.33px] border border-gray-eleven rounded-3xl'></div>
            ),
        },
        {
            id: 7,
            name: 'Summary & Preview',
            notDone: (
                <LuPenLine className='text-[1.125rem]'/>            ),
            done: (
                <div className='w-[13.33px] h-[13.33px] border border-gray-eleven rounded-3xl'></div>
            ),
        },
    ]
  return (
    <div className='w-full lg:w-[18%] h-full flex flex-row lg:flex-col justify-start items-center xl:items-start gap-2.5'>
        {
            content.map((c) => (
                <>
                    <Button key={c.id} onClick={() => setCurrentTab(c.name)} className={`${currentTab === c.name ? 'text-primary font-semibold' : 'text-gray-thirteen font-light'} leading-[18.64px] xl:leading-[21px] text-[.75rem] xl:text-[.875rem] font-outfit gap-2 xl:gap-4 flex flex-col xl:flex-row flex-wrap justify-start items-center cursor-pointer transition-all`}>
                        {
                            currentTab === c.name ? c.notDone : c.done
                        }
                        <p>{c.name}</p>
                    </Button>
                    {
                        c.id === 7 ? (<></>) : (<div className='h-[2px] lg:h-[32px] w-[32px] lg:w-[1px] rounded-xl bg-blue-three my-1 xl:mx-1'></div>)
                    }
                </>
        
            ))
        }
    </div>
  )
}

export default Tab