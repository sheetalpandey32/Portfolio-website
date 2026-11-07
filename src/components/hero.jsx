"use client";

import React from "react";
import Image from "next/image";
import { TypeAnimation } from "react-type-animation";

export default function HeroSection() {
    return (
        <section
            id="home"
            className="bg-white py-10 text-neutral-900 transition-colors dark:bg-black dark:text-white"
        >
            <div className="grid grid-cols-1 sm:grid-cols-12">
                <div className="col-span-7 flex flex-col place-self-center text-center sm:text-left">
                    <h1 className="mb-4 text-5xl font-extrabold text-neutral-900 dark:text-white sm:text-6xl">
                        <span className="bg-gradient-to-r from-blue-500 to-cyan-700 bg-clip-text text-transparent dark:from-blue-300 dark:to-cyan-600">
                            Hello, I&apos;m
                        </span>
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

                    <p className="mb-4 max-w-2xl text-base leading-relaxed text-neutral-600 dark:text-[#ADB7BE] sm:text-lg lg:text-md">
                        Passionate about creating visually stunning, user-friendly digital experiences.
                    </p>

                    <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
                        <button className="w-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-700 px-4 py-3 text-white hover:from-blue-600 hover:to-cyan-800 dark:from-blue-300 dark:to-cyan-600 dark:hover:from-blue-400 dark:hover:to-cyan-500 sm:w-auto sm:min-w-50">
                            Hire Me
                        </button>
                        <a
                            href="/cv.pdf"
                            download="Sheetal-CV.pdf"
                            className="w-full rounded-full border border-neutral-900 bg-transparent px-4 py-3 text-center text-neutral-900 transition-colors hover:bg-neutral-100 dark:border-white dark:text-white dark:hover:bg-slate-800 sm:w-auto sm:min-w-50"
                        >
                            Download Cv
                        </a>
                    </div>
                </div>

                <div className="col-span-5 mt-4 flex justify-center place-self-center lg:mt-0">
                    <div className="relative h-[400px] w-[400px] rounded-full bg-neutral-100 dark:bg-[#181818] lg:h-[500px] lg:w-[500px]">
                        <Image
                            src="/Images/hero.jpg"
                            alt="Hero Image"
                            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transform rounded-full"
                            width={400}
                            height={400}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}