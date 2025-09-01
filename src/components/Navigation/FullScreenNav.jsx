import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import {Link} from "react-router-dom"
import React, { useRef, useState } from "react";

const FullScreenNav = ({ open, setopen }) => {
  const stairsdiv = useRef(null);
 const menuItems = [
  {
    heading: "Work",
    description: "SEE Everything",
    path: "/projects",
    image1: "/Navbar/PJC_SiteK72_Thumbnail_640x290-640x290.jpg",
    image2: "/Navbar/WS---K72.ca---MenuThumbnail-640x290.jpg",
  },
  {
    heading: "Agence",
    description: "Know us",
    path: "/agence",
    image1: "/Navbar/MEL_640X290-640x290.jpg",
    image2: "/Navbar/blank_copie_2-640x290.jpg",
  },
  {
    heading: "Contact",
    description: "Send us a fax",
    path: "/contact",
    image1: "/Navbar/MEL_640X290-640x290.jpg",
    image2: "/Navbar/ier.com-16107673482102220.gif",
  },
  {
    heading: "Blog",
    description: "Read Article",
    path: "/blog",
    image1: "/Navbar/50ff59cc0550df5b36543807a58db98c52e01a22274a317eafbfa5266941579b-640x290.png",
    image2: "/Navbar/ier.com-16107673482102220.gif",
  },
];


  function gaspAnimation() {
    const tl = gsap.timeline();

    tl.from(".stair", {
      height: 0,
      stagger: {
        amount: -0.3,
      },
    });
    tl.to(".stair", {
      y: "0%",

      stagger: {
        amount: -0.4,
      },
    });

    tl.from(
      ".alllink",
      {
        rotateX: 90,
        opacity: 1,

        stagger: {
          each: 0.05,
        },
      },
      "<"
    );
  }

  useGSAP(
    function () {
      if (open) {
        gsap.set(".fullscreennav", { display: "block" });
        gaspAnimation();
      } else {
        gsap.set(".fullscreennav", { display: "none" });
      }
    },
    [open]
  );

  return (
    <>
      <div
        style={{ display: "none" }}
        id="fullScreenNav"
        className="w-full fullscreennav text-white overflow-hidden  h-screen absolute"
      >
        <div ref={stairsdiv} className="h-screen  w-full fixed">
          <div className="h-screen w-full flex">
            <div className="stair h-full w-1/5 bg-black  "></div>
            <div className="stair h-full w-1/5 bg-black  "></div>
            <div className="stair h-full w-1/5 bg-black  "></div>
            <div className="stair h-full w-1/5 bg-black "></div>
            <div className="stair h-full w-1/5 bg-black  "></div>
          </div>
        </div>
        <div className="relative">
          <div className="navlink flex  w-full top-0 p-2 md:p-3  items-start justify-between">
            <div className="">
              <div className="w-24 md:w-30">
                <svg
                  className="w-full"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 103 44"
                >
                  <path
                    fill="white"
                    fillRule="evenodd"
                    d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"
                  ></path>
                </svg>
              </div>
            </div>
            <div
              className="md:h-28 h-20 w-20 md:w-24 cursor-pointer  relative group"
              onClick={() => {
                const tl = gsap.timeline({
                  onComplete: () => {
                    setopen(false);
                  },
                });

                tl.to(".alllink", {
                  display: "none",
                  opacity: 0,
                });

                tl.to(".navlink", {
                  opacity: 0,
                });
                gsap.to(".fullscreennav", {
                  display: "none",
                  delay: 1,
                });
                tl.to(
                  ".stair",
                  {
                    height: 0,
                    stagger: {
                      amount: -0.3,
                    },
                  },
                  "<"
                );
              }}
            >
              <div className="md:h-36 h-28 w-0.5 md:w-1 absolute -rotate-45 origin-top bg-white group-hover:bg-[#D3FD50]"></div>
              <div className="md:h-36 h-28 w-0.5 md:w-1 absolute right-0 rotate-45 origin-top bg-white group-hover:bg-[#D3FD50]"></div>
            </div>
          </div>

          <div className="md:py-0 py-36">
            {menuItems.map((elem, key) => {
              return (
                <div
                  key={key}
                  id="all-links"
                  className="alllink origin-top border-y-1 border-white"
                >
                  <div className="link relative font-[font2] text-5xl md:text-[8vw] uppercase text-center leading-[0.8] md:pt-4 pt-3 ">
                
    <h1>{elem.heading}</h1>
  

                    <div className="absolute moveLink  cursor-pointer  transition-all opacity-0 top-0 flex bg-[#D3FD50]  text-black">
                      <div className="flex moveX  items-center">
                        <h2 className="whitespace-nowrap font-[font1] text-5xl md:text-[8vw] uppercase text-center md:leading-[0.8] pt-1 md:pt-4 ">
                           <Link to={elem.path} onClick={() => setopen(false)}>
    {elem.description}
  </Link>
                        </h2>
                        <img
                          className="md:h-20 md:w-56 h-10 w-36 shrink-0 rounded-full"
                          src={elem.image1}
                          alt=""
                        />

                      <h2 className="whitespace-nowrap font-[font1] text-5xl md:text-[8vw] uppercase text-center md:leading-[0.8] pt-1 md:pt-4 ">
                            <Link to={elem.path} onClick={() => setopen(false)}>
    {elem.description}
  </Link>
                        </h2>
                        <img
                          className="md:h-20 md:w-56 h-10 w-36 shrink-0 rounded-full"
                          src={elem.image2}
                          alt=""
                        />
                      </div>
                      <div className="flex moveX  items-center">
                        <h2 className="whitespace-nowrap font-[font1] text-5xl md:text-[8vw] uppercase text-center md:leading-[0.8] pt-1 md:pt-4 ">
                          <Link to={elem.path} onClick={() => setopen(false)}>
    {elem.description}
  </Link>
                        </h2>
                        <img
                          className="md:h-20 md:w-56 h-10 w-36 shrink-0 rounded-full"
                          src={elem.image1}
                          alt=""
                        />

                      <h2 className="whitespace-nowrap font-[font1] text-5xl md:text-[8vw] uppercase text-center md:leading-[0.8] pt-1 md:pt-4 ">
                            <Link to={elem.path} onClick={() => setopen(false)}>
    {elem.description}
  </Link>
                        </h2>
                        <img
                          className="md:h-20 md:w-56 h-10 w-36 shrink-0 rounded-full"
                          src={elem.image2}
                          alt=""
                        />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default FullScreenNav;
