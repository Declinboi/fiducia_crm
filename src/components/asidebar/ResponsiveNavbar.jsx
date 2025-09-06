import sidebar from '../../assets/fiducia-sidebar.svg'
import logo from '../../assets/fiducia-logo.svg'
import { Link } from 'react-router-dom'
import { AnimatePresence } from 'motion/react'
import * as motion from "motion/react-client";
import NavigationPortalModal from '../modals/NavigationPortalModal';
import { useState } from 'react';

const ResponsiveNavbar = () => {
  const [loggedOutModal, setLoggedOutModal] = useState()
  return (
    <nav className='xl:hidden px-4 py-6 w-full h-[74px] flex justify-between items-center'>
      <Link to={`/dashboard`}>
        <img width={94.17} height={20} src={logo} alt="Fiducia Logo" />
      </Link>
      <img width={24} height={24} className='cursor-pointer' src={sidebar} alt="Sidebar Icon" />
      <AnimatePresence initial={false}>
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0 }}
          key="box"
        >
          <NavigationPortalModal setLoggedOutModal={setLoggedOutModal} />
        </motion.div>
      </AnimatePresence>
    </nav>
  )
}

export default ResponsiveNavbar