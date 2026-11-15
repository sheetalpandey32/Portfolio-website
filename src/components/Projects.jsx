import React from "react";
import { CodeBracketIcon } from "@heroicons/react/24/outline";
import Link from "next/link";

const Projects = ({ imgUrl, title, description, tags = [], gitUrl }) => {
  return (
    <div>
      <div
        className="group relative h-52 rounded-t-xl md:h-64"
        style={{
          backgroundImage: `url(${imgUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="overlay absolute left-0 top-0 hidden h-full w-full items-center justify-center bg-[#181818]/0 transition-all duration-500 group-hover:flex group-hover:bg-[#181818]/80">
          <Link
            href={gitUrl}
            className="group/link mr-2 flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#ADB7BE] hover:border-white"
          >
            <CodeBracketIcon className="h-10 w-10 cursor-pointer text-[#ADB7BE] group-hover/link:text-white" />
          </Link>
          
        </div>
        <Link
    href={gitUrl}
    className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#181818]/80 md:hidden"
  >
    <CodeBracketIcon className="h-6 w-6 text-white group-hover/linnk:text-white" />
  </Link>
      </div>

      <div className="mt-3 rounded-b-xl bg-neutral-100 px-4 py-6 text-neutral-900 transition-colors dark:bg-[#181818] dark:text-white">
        <h5 className="mb-2 text-xl font-semibold">{title}</h5>
        <p className="text-neutral-600 dark:text-[#ADB7BE]">{description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-neutral-200 px-4 py-1.5 text-sm text-neutral-700 dark:bg-gray-700/50 dark:text-gray-200"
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