import React from 'react'
import Navbar from '../../components/navbar/Navbar'
import banner from '../../assets/login/login-banner.webp'
import { Link } from 'react-router-dom'
import Button from '../../components/button/Button'
import lock from '../../assets/icons/lock-icon.webp'

const AttemptLimitReached = () => {
  return (
    
    <section className='w-full bg-white'>
      <Navbar/>
      <div className='max-w-[1400px] mx-auto flex flex-col lg:flex-row gap-10 justify-between items-center pt-5 pb-10 px-8 lg:px-20'>
        <img loading='lazy' src={banner} alt={`Fiducia Dashboard`} className='lg:w-[50%] h-[886px]'/>

        <div className='lg:w-[470px] h-[439px] bg-input border border-gray-five rounded-2xl p-8 flex flex-col justify-between items-center'>
            <div className='flex flex-col justify-center items-center gap-4'>
                <img width={24} height={24} src={lock} alt="Lock Icon" />
                <h1 className='text-general-text leading-[30.24px] font-medium text-[1.5rem]'>Account temporarily locked</h1>
            </div>
            <p className='text-general-text leading-[33px] font-normal text-[1.125rem] text-center w-full lg:w-[400px] lg:h-[85px]'>Your account has been temporarily locked due<br/> to multiple invalid login attempts.  <br/> You can:</p>
            <Button className='bg-primary text-white lg:w-[313px] h-[64px] rounded-3xl font-bold text-[1rem] leading-[20.16px]'>Reset Password</Button>
            <Link href={`/`} className='text-primary font-semibold leading-[20.16px] text-[1rem] underline'>Contact support</Link>
        </div>
        
      </div>
    </section>
  )
}

export default AttemptLimitReached