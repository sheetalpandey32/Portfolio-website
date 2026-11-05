"use client";

import React, { useRef} from 'react';
import Projects from "./Projects";
import { motion, useInView } from "framer-motion";

const projectsData = [
  {
    id: 1,
    imgUrl: "Images/project/project1.png",
    title: "Blog Website",
    description: "A blog website built with Next.js, Tailwind CSS, and Node.js. It allows users to read and write blog posts, as well as manage their own content through a user-friendly interface.",
    tags: ["Next.js", "Tailwind CSS", "Node.js"],
    gitUrl: "https://github.com/sheetalpandey32/Blog",
  },
  {
    id: 2,
    imgUrl: "Images/project/project2.png",
    title: "Url Shortener",
    description: "A URL shortener built with Ejs, Tailwind CSS, and Node.js. It allows users to shorten long URLs and track their usage through a simple and intuitive interface.",
    tags: ["Ejs", "Tailwind CSS", "Node.js"],
    gitUrl: "https://github.com/sheetalpandey32/URL_Shortner"
  },
  {
    id: 3,
    imgUrl: "Images/project/project3.png",
    title: "Food Delivery Website",
    description: "A food delivery website built with Next.js, Tailwind CSS, Express.js and Node.js. It allows users to browse and order food from local restaurants, as well as track their deliveries through a user-friendly interface.",
    tags: ["Next.js", "Tailwind CSS", "Express.js", "Node.js"],
    gitUrl: "https://github.com/sheetalpandey32/Food_Order_Project",
  }
];

const Project = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    const cardVariants = {
    initial: { y: 50, opacity: 0 },
    animate: { y: 0, opacity: 1 },
  };
  
    return (
       <section id="projects" className="black py-20">
          <h2 className="relative text-center text-4xl font-bold text-white mt-4 mb-8 md:mb-12">
            Projects
            <span className="mx-auto mt-3 block h-1 w-24 rounded-full bg-gradient-to-r from-blue-300 to-cyan-600"></span>
          </h2>
             <ul ref={ref} className="grid md:grid-cols-3 gap-8 md:gap-12">
        {projectsData.map((project, index) => (
          <motion.li
            key={project.id}
            variants={cardVariants}
            initial="initial"
            animate={isInView ? "animate" : "initial"}
            transition={{ duration: 0.3, delay: index * 0.4 }}
          >
            <Projects
              title={project.title}
              description={project.description}
              imgUrl={project.imgUrl}
              tags={project.tags}
              gitUrl={project.gitUrl || "#"}
              
            />
          </motion.li>
        ))}
        </ul>
          </section>
    );
};

export default Project;