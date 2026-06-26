import React from 'react'
import { Link } from 'react-router'

const HomeBottomText = () => {
  return (
  <div className='flex  justify-center gap-6 font-[font2]'>
      <Link to={'/Project'}  className='uppercase hover:border-[#D3FD50] hover:text-[#D3FD50] text-[6.5vw] items-center leading-[6vw] py-1 pt-2 border-3 border-white rounded-full px-5'>Work</Link>
      <Link to={"/Agents"} className='uppercase hover:border-[#D3FD50] hover:text-[#D3FD50] text-[6.5vw] items-center leading-[6vw] py-1 pt-2 border-3 border-white rounded-full px-5'>Agency</Link>
  </div>
  )
}

export default HomeBottomText
