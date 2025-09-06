import React, { useState } from 'react'
import OperationsInputterAsideBar from '../../components/asidebar/OperationsInputterAsideBar';

const OperationsInputterLayout = ({children}) => {
  return (
    <main className='flex flex-row items-start bg-dashboard-bg min-h-screen overflow-auto w-full relative'>
      <OperationsInputterAsideBar />
      <section className={`transition-all w-full overflow-y-auto h-screen p-6`}>
        {children}
      </section>
    </main>
  )
}

export default OperationsInputterLayout