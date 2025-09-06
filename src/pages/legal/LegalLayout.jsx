import React, { useState } from 'react'
import OperationsInputterAsideBar from '../../components/asidebar/OperationsInputterAsideBar';
import ComplianceAsidebar from '../../components/asidebar/ComplianceAsidebar';
import LeadAsidebar from '../../components/asidebar/LeadAsidebar';
import LegalAsidebar from '../../components/asidebar/LeadAsidebar';

const LegalLayout = ({children}) => {
  return (
    <main className='flex flex-row items-start bg-dashboard-bg min-h-screen overflow-auto w-full relative'>
      <LegalAsidebar />
      <section className={`transition-all w-full overflow-y-auto h-screen p-6`}>
        {children}
      </section>
    </main>
  )
}

export default LegalLayout