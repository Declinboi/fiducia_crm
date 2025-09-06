import React from 'react'
import LazyImage from '../LazyImages'
import logo from '../../assets/fiducia-logo.svg'

const Navbar = () => {
  return (
    <nav className='w-full h-20 flex justify-between items-center px-8 lg:px-18'>
        <img className='w-[117px] h-[32px]' src={logo} alt="Fiducia Logo" loading='lazy' />
    </nav>
  )
}

export default Navbar