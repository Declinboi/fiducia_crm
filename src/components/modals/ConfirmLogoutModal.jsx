import React from 'react'
import logoutIcon from "../../assets/icons/logout.webp"
import Button from '../button/Button';
import { IoIosArrowForward } from 'react-icons/io';
import { Link, useNavigate } from "react-router-dom";

const ConfirmLogoutModal = ({setLoggedOutModal}) => {
  const navigate = useNavigate();
  return (
    <div className='fixed w-full h-screen top-0 left-0 bottom-0 z-[100] right-0 bg-light-text/75 flex justify-center items-center'>
        <div className='bg-white font-outfit w-[80%] xl:w-[547px] h-[480px] rounded-2xl py-6 px-6 flex flex-col gap-12 justify-center items-center text-center'>
            <div className='flex flex-col justify-center items-center gap-4'>
              <img width={33.33} height={33.33} src={logoutIcon} alt="Logout Icon" />
              <h1 className='font-medium leading-[30.24px] text-2xl'>Confirm Log Out?</h1>
              <p className='text-gray-eleven font-normal leading-[35px] text-[.875rem] w-full xl:w-[379px]'>
                You will have to log back in to continue
              </p>
            </div>
            <div className='w-full flex justify-center items-center gap-6'>
                <Button onClick={() => navigate("/")} className='w-full lg:w-[313px] bg-primary h-[64px] flex justify-center items-center text-white rounded-3xl font-bold leading-[20.16px] text-[1rem]'>Yes, Log out</Button>
                <Button onClick={() => setLoggedOutModal(false)} className='cursor-pointer w-full lg:w-[313px] bg-white h-[64px] flex justify-center items-center text-primary rounded-3xl font-bold leading-[20.16px] text-[1rem] border border-gray-border-two'>
                    Cancel
                    <IoIosArrowForward size={16}/>
                </Button>
            </div>
        </div>
    </div>
  )
}

export default ConfirmLogoutModal





    