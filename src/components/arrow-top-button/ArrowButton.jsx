import React from 'react'
import Button from '../button/Button'
import arrowTopLeft from '../../assets/icons/arrow-top-left-icon.webp';

const ArrowButton = ({setEventTrue, setEventFalse}) => {
  return (
    <Button onClick={setEventTrue} className='rounded-xl bg-gray-two border border-background w-8 h-8 flex justify-center items-center cursor-pointer'>
      <img width={10.13} height={10.13} src={arrowTopLeft} alt="Arrow Top Left" />
    </Button>
  )
}

export default ArrowButton


