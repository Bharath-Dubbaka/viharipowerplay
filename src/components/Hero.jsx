import React from "react";
import Image from "next/image";
import { IconBrandYoutube } from "@tabler/icons-react";

const Hero = () => {
  return (
    <div className="relative w-full overflow-hidden bg-transparent z-10">
      <div className="relative w-full h-[500px] md:h-[600px] ">
        {/* Mobile Fallback Image */}
        <Image
          src="/images/RVthree.webp"
          alt="Hanuma Vihari"
          fill
          className="object-cover md:hidden animate-fade-in"
          quality={100}
          priority
        />
        {/* Desktop / Large Screen Image Container */}
        {/* Added absolute and start-[40%] to shift the entire container frame */}
        <div className="hidden md:block absolute inset-y-0 start-[50%] end-0">
          <Image
            src="/images/RVoneEdit.jpg"
            alt="Hanuma Vihari"
            fill
            className="object-cover animate-fade-in"
            quality={100}
            priority
          />
        </div>

        {/* Desktop Overlay Block */}
        <div className="hidden md:block absolute top-0 w-full h-full   ">
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <polygon points="0,0 55,0 35,100 0,100" fill="#f8fafc" />
          </svg>
        </div>
      </div>

      {/* Overlay Core Content */}
      <div className="absolute top-0 left-0 w-full md:w-7/12 lg:w-5/12 p-6 md:p-12 z-20 flex flex-col justify-end md:justify-center h-full">
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-100 md:text-blue-900 mb-6 drop-shadow-md md:drop-shadow-none">
          Vihari PowerPlay: Grit, Analysis & Mastery!
        </h1>

        <p className="text-base md:text-lg text-slate-100 md:text-slate-700 mb-6 font-medium drop-shadow-sm md:drop-shadow-none">
          Explore critical reviews, structural team strategies, and test match
          mindsets with Indian Test batsman
          <span className="font-extrabold text-amber-400 md:text-amber-600">
            {" "}
            Hanuma Vihari
          </span>
          . From the legendary Sydney draw to the tactical domestic
          battlegrounds, dissect the game like never before.
        </p>

        <div className="flex items-center text-sm text-slate-800 md:text-slate-500 mt-2 bg-slate-200/90 md:bg-transparent rounded-lg p-4 md:p-0">
          <span className="font-semibold text-slate-900 md:text-slate-600">
            New Episode Out Now
          </span>
          <span className="mx-2">•</span>
          <span className="flex cursor-pointer text-red-600 hover:text-red-700 font-bold transition">
            Watch on YouTube
            <IconBrandYoutube className="w-5 h-5 ml-2 text-red-600" />
          </span>
        </div>
      </div>
    </div>
  );
};

export default Hero;
