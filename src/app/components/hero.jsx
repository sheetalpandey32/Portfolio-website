"use client";

import React from "react";
import Image from "next/image";
import { TypeAnimation } from "react-type-animation";

export default function HeroSection() {
    return(
        <section>
            <div className=" grid grid-cols-1 sm:grid-cols-12 ">
                <div className="col-span-7 place-self-center text-center sm:text-left flex flex-col ">
            <h1 className="text-white mb-4 text-5xl sm:text-6xl font-extrabold">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-600">Hello, I&apos;m</span>
              <span className="block">
                <TypeAnimation
                  sequence={[
                    "Sheetal",
                    1000,
                    "Bsc.CSIT Student",
                    1000,
                    "Web Developer",
                    1000,
                    "Graphic Designer",
                    1000,
                  ]}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                />
              </span>
            </h1>
            <p className="text-[#ADB7BE] text-base sm:text-lg mb-4 lg:text-md max-w-2xl leading-relaxed">
              I&apos;m passionate &amp; dedicated to creating visually stunning &amp; user-friendly digital experiences.
             With a strong foundation  in both front-end and back-end development, <br/> I specialize in crafting responsive websites that seamlessly blend aesthetics with functionality.
            </p>
            <div>
                <button className="bg-gradient-to-r from-blue-300 to-cyan-600 text-white hover:from-blue-400 hover:to-cyan-500 py-3 px-8 w-full sm:w-fit rounded-full mr-4">
                    Hire Me
                </button>
                <button className="bg-transparent text-white border border-white hover:bg-slate-800 hover:text-white mt-3 py-3 px-6 rounded-full">
                    Download Cv
                </button>
            </div>
          </div>
         
          <div className="col-span-5 place-self-center flex justify-center mt-4 lg:mt-0"> 
           <div className="rounded-full bg-[#181818] w-[300px] h-[300px] lg:w-[400px] lg:h-[400px] relative ">
           <Image
             src="/Images/hero.jpg"
             alt="Hero Image"
             className="absolute transform -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2 rounded-full"
             width={300}
             height={300}
            />
           </div>
         </div>
          </div>
        </section>
    );
};
