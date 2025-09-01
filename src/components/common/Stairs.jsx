import React, { useRef }  from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useLocation } from 'react-router-dom'
const Stairs = (props) => {
    const stairsdiv=useRef(null)
    const latestpath=useLocation().pathname
    const pageref=useRef(null)
      useGSAP(function(){
        const tl=gsap.timeline()
        tl.to(stairsdiv.current,{
          display:"block"
        })
        tl.from('.stair',{
           height:0,
           stagger:{
            amount:-0.25
           }
        })
        tl.to('.stair',{
           y:'100%',
           stagger:{
            amount:-0.25
           }
        })
        tl.to(stairsdiv.current,{
          display:"none"
        })
        tl.to('.stair',{
           y:'0%'
        
        })

        gsap.from(pageref.current,{
            opacity:0,
            delay:1,
            scale:1.2
        })
    
      },[latestpath])
  return (
    <div>
      <div ref={stairsdiv} className='h-screen w-full  z-10 fixed top-0'>
  <div className='h-screen w-full flex'>
<div className='stair h-full w-1/5 bg-black  '></div>
<div className='stair h-full w-1/5 bg-black  '></div>
<div className='stair h-full w-1/5 bg-black  '></div>
<div className='stair h-full w-1/5 bg-black '></div>
<div className='stair h-full w-1/5 bg-black  '></div>

  </div>


</div>
<div ref={pageref}>
    {props.children}
</div>
    </div>
  )
}

export default Stairs
