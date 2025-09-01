import React, { useEffect } from "react";
import ProjectCard from "../components/Projects/ProjectCard";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
const Projects = ({setbgColor}) => {
  useEffect(()=>{
        setbgColor("white")
      },[setbgColor])
  const projects = [
    {
      image1:
        "https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_1280x960-1280x960.jpg",
      image2:
        "https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---Thumbnail-1280x960.jpg",
    },
    {
      image1:
        "https://k72.ca/uploads/caseStudies/OKA/OKA_thumbnail-1280x960.jpg",
      image2:
        "https://k72.ca/uploads/caseStudies/Opto/thumbnailimage_opto-1280x960.jpg",
    },
    {
      image1:
        "https://k72.ca/uploads/caseStudies/LAMAJEURE_-_Son_sur_mesure/chalaxeur-thumbnail_img-1280x960.jpg",
      image2:
        "https://k72.ca/uploads/caseStudies/SHELTON/thumbnailimage_shelton-1280x960.jpg",
    },
  ];
  gsap.registerPlugin(ScrollTrigger);
  useGSAP(function () {
  gsap.from(".hero", {
  scaleY: 0.2,
  transformOrigin: "top",
  ease: "power3.out",
  stagger: { amount: 0.3 },
  scrollTrigger: {
    trigger: ".cards",
    start: "top 100%",
    end: "top -160%",
    scrub: 1.2, // buttery scroll
  },
});

  });
  return (
    <div className="p-2 h-[100vh]">
      <div className=" pt-[39vh]">
        <h2 className="font-[font2] text-7xl md:text-[15vw]">WORK</h2>
      </div>
      <div className="-md:mt-20 cards">
        {projects.map((elem, key) => {
          return (
            <div key={key} className="hero w-full h-100 md:flex-row flex-col mb-4 flex md:gap-4 gap-2">
              <ProjectCard image1={elem.image1} image2={elem.image2} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Projects;
