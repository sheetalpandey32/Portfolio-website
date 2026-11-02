import React from "react";
import Image from "next/image";

export default function HeroSection() {
    return(
        <section>
            <div className=" grid grid-cols-1 sm:grid-cols-12 ">
                <div className="col-span-7 place-self-center text-center sm:text-left flex flex-col ">
            <h1 className="text-white mb-4 text-5xl sm:text-6xl font-extrabold">
                 Hello, I&apos;m Sheetal 
            </h1>
            <p className="text-[#ADB7BE] text-base sm:text-lg mb-4 text-lg lg:text-xl">
                I am a Web Developer
            </p>
            <div>
                <button className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:from-blue-400 hover:to-cyan-500 py-3 px-8 w-full sm:w-fit rounded-full mr-4">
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
