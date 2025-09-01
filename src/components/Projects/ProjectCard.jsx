import React from 'react'

const ProjectCard = ({image1,image2}) => {
  return (
  <>
  <div className='h-full relative group cursor-pointer hover:rounded-[50px] transition-all md:w-1/2 overflow-hidden'>
  <img className='h-full w-full object-cover' src={image1} alt="" />
  <div className='absolute opacity-0 group-hover:opacity-100 transition-all top-0 left-0 flex justify-center items-center bg-black/10 h-full w-full'>
    <h2 className='md:text-6xl text-2xl uppercase border-2 font-[font2] text-white border-white px-3 md:px-6 pt-1 md:pt-2 rounded-full'>View Project</h2>
  </div>
  </div>
    <div className='h-full relative group cursor-pointer hover:rounded-[50px] transition-all md:w-1/2 overflow-hidden'>
  <img className='h-full w-full object-cover' src={image2} alt="" />
  <div className='absolute opacity-0 group-hover:opacity-100 transition-all top-0 left-0 flex justify-center items-center bg-black/10 h-full w-full'>
    <h2 className='md:text-6xl text-2xl uppercase border-2 font-[font2] text-white border-white px-3 md:px-6 pt-1 md:pt-2 rounded-full'>View Project</h2>
  </div>
  </div>
  
</>
  )
}

export default ProjectCard
