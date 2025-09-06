
import React, { useState } from 'react'
import OperationsInputterAsideBar from '../../components/asidebar/OperationsInputterAsideBar';
import ComplianceAsidebar from '../../components/asidebar/ComplianceAsidebar';

const ComplianceLayout = ({children}) => {
  return (
    <main className='flex flex-row items-start bg-dashboard-bg min-h-screen overflow-auto w-full relative'>
      <ComplianceAsidebar />
      <section className={`transition-all w-full overflow-y-auto h-screen p-6`}>
        {children}
      </section>
    </main>
  )
}

export default ComplianceLayout