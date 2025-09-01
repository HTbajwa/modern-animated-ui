import React from "react";
import Video from "./Video";

const HomeHeroText = () => {
  return (
    <div className="font-[font1] md:mt-0 mt-64 pt-4 text-center">
      <div className="text-[12vw] md:text-[9.5vw] uppercase flex items-center justify-center leading-[8.5vw]">
        THE SPARK FOR
      </div>
      <div className="text-[12vw] md:text-[9.5vw] uppercase flex items-start  justify-center leading-[8.5vw]">
        ALL
        <div className="h-[7vw] w-[16vw]  rounded-full  overflow-hidden flex items-center justify-center">
          <Video />
        </div>
        THINGS
      </div>
      <div className="text-[12vw] md:text-[9.5vw] uppercase leading-[8.5vw]">CREATIVE</div>
    </div>
  );
};

export default HomeHeroText;
