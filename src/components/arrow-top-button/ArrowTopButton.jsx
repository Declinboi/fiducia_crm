import React from 'react'
import arrowTopLeft from '../../assets/icons/arrow-top-left-icon.webp';
import { Link } from 'react-router-dom';

const ArrowTopButton = ({ route }) => {
  return (
    <Link to={route} className='rounded-xl bg-gray-two border border-background w-8 h-8 flex justify-center items-center cursor-pointer'>
      <img width={10.13} height={10.13} src={arrowTopLeft} alt="Arrow Top Left" />
    </Link>
  )
}

export default ArrowTopButton