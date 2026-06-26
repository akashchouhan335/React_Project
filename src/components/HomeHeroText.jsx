import React from 'react'
import Video from './Video'

const HomeHeroText = () => {
  return (
    <div className='font-[font1] py-3 flex flex-col items-center'>
        <div className='text-[9.5vw] uppercase flex justify-center leading-[8.8vw] items-center'>The spark for</div>
        <div className='text-[9.5vw] uppercase flex justify-center leading-[8.8vw] rounded-full'>all 
            <div className='h-[7.5vw] w-[16.5vw] overflow-hidden  rounded-full relative flex items-center justify-center'> <Video className='rounded-full' /> </div>
            things</div>
        <div className='text-[9.5vw] uppercase flex justify-center leading-[8.8vw] items-center'>creative</div>
    </div>
  )
}

export default HomeHeroText