import React from 'react';
import { CodeBracketIcon } from "@heroicons/react/24/outline";
import Link from 'next/link';

const Projects = ({imgUrl, title, description, tags=[], gitUrl }) => {
  return (
    <div>
    <div className="h-52 md:h-64  rounded-t-xl relative group"
      style={{ backgroundImage: `url(${imgUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
     >            
        <div className="overlay items-center justify- center absolute top-0 left-0 w-full h-full bg-[#181818] bg-opacity-0 hidden group-hover:flex group-hover:bg-opacity-80 transition-all duration-500 ">
            <Link
            href={gitUrl}
            className="flex h-14 w-14 mr-2 border-2 items-center justify-center rounded-full border-[#ADB7BE] hover:border-white group/link"
            >
            <CodeBracketIcon className="h-10 w-10 text-[#ADB7BE] items-center justify-center cursor-pointer group-hover/link:text-white" />
            </Link>
            
           
        </div>
    </div>
    <div className=" text-white rounded-b-xl mt-3 bg-[#181818] py-6 px-4">
      <h5  className="text-xl font-semibold mb-2">{title}</h5>
      <p className=" text-[#ADB7BE]">{description}</p>
      <div className="mt-4 flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span
          key={tag}
          className="rounded-full bg-gray-700/50 px-4 py-1.5 text-sm text-gray-200"
        >
          {tag}
        </span>
      ))}
    </div>
    </div>
    </div>
  );
};

export default Projects;