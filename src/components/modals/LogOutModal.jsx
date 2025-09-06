import React, { useState } from 'react'
import { FiLogOut } from 'react-icons/fi'
import Button from '../button/Button';
import * as motion from "motion/react-client";

const LogOutModal = ({setLoggedOutModal}) => {
  return (
    <motion.button
      onClick={() => setLoggedOutModal(true)} 
      className='bg-white w-[195px] h-[80px] py-3 px-6 gap-3 rounded-xl shadow-sm mt-4 flex justify-center items-center z-50 cursor-pointer'
      whileTap={{ y: 1 }}
    >
      <FiLogOut className='text-red-text text-[1.25rem]' />
      <p className='text-light-text font-normal font-outfit text-[.875rem]'>Log out</p>
    </motion.button>
  )
}

export default LogOutModal