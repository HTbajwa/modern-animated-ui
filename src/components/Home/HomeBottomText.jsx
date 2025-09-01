import React from 'react'
import { Link } from 'react-router-dom'

const HomeBottomText = () => {
  return (
    <div className='font-[font2] flex items-center justify-center pb-2 gap-5 '>
        <p className='absolute md:w-[17vw] w-64 md:right-10 right-0 bottom-24   font-[font1] md:text-sm text-xs md:leading-relaxed leading-tight'>
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; K72 is an agency that builds brands from every angle. Today, tomorrow and years from now. We think the best sparks fly when comfort zones get left behind and friction infuses our strategies, brands and communications with real feeling. We’re transparent, honest and say what we mean, and when we believe in something, we’re all in.</p>
     <Link to='/projects' className="text-[6vw] pt-1 hover:border-[#D3FD50] hover:text-[#D3FD50] leading-[6vw] px-3 md:px-10 border-2 md:border-3 border-white rounded-full md:pt-2  uppercase">Work</Link>
     <Link to='/agence' className="text-[6vw]  pt-1 hover:border-[#D3FD50] hover:text-[#D3FD50] leading-[6vw] px-3 md:px-10 border-2 md:border-3 border-white rounded-full md:pt-2 uppercase">Agency</Link>
    </div> 
  )
}

export default HomeBottomText
