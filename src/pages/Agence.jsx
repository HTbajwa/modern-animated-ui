import React, { useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
const Agence = ({setbgColor}) => {
  useEffect(()=>{
    setbgColor("white")
  },[setbgColor])
  gsap.registerPlugin(ScrollTrigger);
  const imageRefDiv = useRef(null);
  const imageRef=useRef(null);
    const imageArray = [
    '/images/Carl_480x640-480x640.jpg',
    '/images/Olivier_480x640-480x640.jpg',
    '/images/Lawrence_480x640-480x640.jpg',
    '/images/HugoJoseph_480x640-480x640.jpg',
    '/images/ChantalG_480x640-480x640.jpg',
    '/images/MyleneS_480x640-480x640.jpg',
    '/images/SophieA_480x640-480x640.jpg',
    '/images/Claire_480x640-480x640.jpg',
    '/images/Michele_480X640-480x640.jpg',
    '/images/MEL_480X640-480x640.jpg',
    '/images/CAMILLE.jpg',
    '/images/MAXIME.jpg',
    '/images/MEGGIe.jpg',
    '/images/joel.jpg',
  ]
  useGSAP(function () {

    const isDesktop=window.matchMedia("(min-width:768px)").matches

  if(isDesktop)
  {
      gsap.to(imageRefDiv.current, {
      scrollTrigger: {
        trigger: imageRefDiv.current,
        start: "top top",   
        end:'top -170%',
        scrub:1,
        pin:true,
        pinSpacing:true,
        pinReparent:true,
        pinType:"transform",
        anticipatePin:1,
        invalidateOnRefresh:true,
         onUpdate: (elem) => {
          let imageIndex;
          if (elem.progress < 1) {
            imageIndex = Math.round(elem.progress * (imageArray.length-1))
          } else {
            imageIndex = imageArray.length - 1
          }
          imageRef.current.src = imageArray[imageIndex]
        }
      },
    });
  }
  else{
    let index=0;
    const interval=setInterval(()=>{
      index=(index+1)%imageArray.length
      if(imageRef.current)
      {
        imageRef.current.src=imageArray[index]
      }
    },1000)
    return ()=> clearInterval(interval)
  }
  });
  return (
    <div>
      <div className="section1  py-1 text-black">
        <div
          ref={imageRefDiv}
          className="md:h-[20vw] h-[30vw]  overflow-hidden rounded-xl md:rounded-3xl w-[20vw] md:w-[15vw] absolute top-36  md:top-30 !left-[15vw] md:left-[30vw] "
        >
          <img
          ref={imageRef}
            className="w-full object-cover h-full"
            src="https://k72.ca/uploads/teamMembers/Carl_480x640-480x640.jpg"
            alt=""
          />
        </div>
        <div className="relative font-[font2]">
          <div className="md:mt-[53vh] mt-[34vh]">
            <div className="text-[19vw] text-center uppercase leading-[18vw]">
              SEVEN7Y TWO
            </div>
          </div>

          <div className="md:pl-[40%]  p-3 mt-16 md:mt-3 pr-[6%]">
            <p className="md:text-5xl text-lg leading-tight">
              &nbsp; &nbsp; &nbsp; &nbsp;
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
              We’re inquisitive and open-minded, and we make sure creativity
              crowds out ego from every corner. A brand is a living thing, with
              values, a personality and a story. If we ignore that, we can
              achieve short-term success, but not influence that goes the
              distance. We bring that perspective to every brand story we help
              tell.
            </p>
          </div>
        </div>
      </div>
      <div className="section2 h-screen"></div>
    </div>
  );
};

export default Agence;
