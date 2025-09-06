import React, { useState } from 'react'
import Asidebar from '../../components/asidebar/Asidebar'
import ResponsiveAsidebar from '../../components/asidebar/ResponsiveAsidebar';
import ResponsiveNavbar from '../../components/asidebar/ResponsiveNavbar';
import { AnimatePresence } from 'motion/react';
import DeleteLeadEntry from '../../components/modals/DeleteLeadEntry';
import * as motion from "motion/react-client";
import ConfirmLogoutModal from '../../components/modals/ConfirmLogoutModal';



const DashboardLayout = ({children}) => {
    // const [toggleDashboard, setToggleDashboard] = useState(false);
    const [loggedOutModal, setLoggedOutModal] = useState(false);
        
  return (
    <main className='flex flex-row items-start bg-dashboard-bg min-h-screen overflow-auto w-full relative'>
      <Asidebar loggedOutModal={loggedOutModal} setLoggedOutModal={setLoggedOutModal} />
      
        <AnimatePresence initial={false} >
            {loggedOutModal ? (
                <motion.div
                    initial={{ opacity: 0}}
                    animate={{ opacity: 1}}
                    exit={{ opacity: 0}}
                    key="box"
                >
                <ConfirmLogoutModal setLoggedOutModal={setLoggedOutModal} />
                </motion.div>
            ) : null}
        </AnimatePresence>
      <section className={`transition-all overflow-y-auto w-full h-screen pl-3 pr-4 lg:pr-7 py-6 lg:py-9 relative z-30`}>
        {children}
      </section>
    </main>
  )
}

export default DashboardLayout