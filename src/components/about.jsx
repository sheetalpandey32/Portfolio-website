"use client";

import { useTransition, useState } from "react";
import {
    CodeBracketIcon,
    ServerIcon,
    CircleStackIcon,
    WrenchScrewdriverIcon,
    ShareIcon,
    AcademicCapIcon ,
} from "@heroicons/react/24/outline";

const skillGroups = [
    {
        title: "Frontend",
        icon: CodeBracketIcon,
        items: ["Next.js", "React", "Tailwind CSS", "Javascript"],
    },
    {
        title: "Backend",
        icon: ServerIcon,
        items: ["Node.js", "Express.js"],
    },
    {
        title: "Database",
        icon: CircleStackIcon,
        items: ["MongoDB", "PostgreSQL"],
    },
    {
        title: "Tools",
        icon: WrenchScrewdriverIcon,
        items: ["VS Code", "Docker", "Postman"],
    },
    {
        title: "Version Control",
        icon: ShareIcon,
        items: ["Git", "GitHub"],
    },
];

const educationGroups = [
  {
    title: "BSc Computer Science and Information Technology",
    icon: AcademicCapIcon,
    institution: "Patan Multiple Campus, Lalitpur",
    year: "2022-2026",
  },
  {
    title: "+2 Science",
   icon: AcademicCapIcon,
    institution: "Kalika Secondary School, Butwal",
    year: "2020-2022",
  },
];

const About = () => {
    const [tab, setTab] = useState("skills");
    const [isPending, startTransition] = useTransition();

    const handleTabChange = (id) => {
        startTransition(() => {
            setTab(id);
        });
    };

    return (
        <section id="about" className="bg-black py-10 text-white">
            <div className="container mx-auto flex min-h-[300px] flex-col items-center justify-center px-4 py-8 text-center sm:py-16">
                <h2 className="mb-2 text-4xl font-extrabold text-white">
                    About{" "}
                    <span className="bg-gradient-to-r from-blue-300 to-cyan-600 bg-clip-text text-transparent">
                        Me
                    </span>
                </h2>
                <div
                    className="mb-6 h-1 w-24 rounded-full bg-gradient-to-r from-blue-300 to-cyan-600"
                    aria-hidden="true"
                />
                <p className="max-w-6xl text-base text-[#ADB7BE] sm:text-lg">
                    I&apos;m a passionate Web Developer dedicated to creating visually stunning &amp; user-friendly digital experiences.
                    With a strong foundation in both front-end and back-end development,
                    I specialize in crafting responsive websites that seamlessly blend aesthetics with functionality.
                </p>

                {/* Tabs */}
                <div className="mt-8 flex w-full justify-center gap-4 border-b border-[#33353F] pb-4">
                    {["skills", "education"].map((id) => (
                        <button
                            key={id}
                            type="button"
                            onClick={() => handleTabChange(id)}
                            className={`relative px-3 pb-3 text-2xl font-bold capitalize transition-colors ${
                                tab === id
                                    ? "bg-gradient-to-r from-blue-300 to-cyan-600 bg-clip-text text-transparent"
                                    : "bg-gradient-to-r from-blue-300/70 to-cyan-600/70 bg-clip-text text-transparent hover:from-blue-300 hover:to-cyan-600"
                            }`}
                        >
                            {id}
                            {tab === id && (
                                <span
                                    className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-gradient-to-r from-blue-300 to-cyan-600"
                                    aria-hidden="true"
                                />
                            )}
                        </button>
                    ))}
                </div>

                {/* Tab content */}
                <div
                    className={`mt-8 w-full max-w-6xl text-left transition-opacity ${
                        isPending ? "opacity-60" : "opacity-100"
                    }`}
                >
                    {tab === "skills" ? (
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {skillGroups.map(({ title, icon: Icon, items }) => (
                                <div
                                    key={title}
                                    className="rounded-xl border border-white/10 hover:border-cyan-500 bg-[#121828] p-6"
                                >
                                    <div className="mb-4 flex items-center gap-3">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-400">
                                            <Icon className="h-6 w-6" />
                                        </div>
                                        <h3 className="text-xl font-bold text-white">{title}</h3>
                                    </div>

                                    <ul className="flex flex-wrap gap-2">
                                        {items.map((item) => (
                                            <li
                                                key={item}
                                                className="rounded-full bg-white/10 px-3.5 py-1.5 text-sm text-[#ADB7BE]"
                                            >
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div
               className={`mt-8 w-full max-w-6xl text-left transition-opacity ${
                 isPending ? "opacity-60" : "opacity-100"
           }`}
            >
                    {tab === "education" ? (
                <div className="flex flex-col gap-6">
               {educationGroups.map(({ title, icon: Icon, institution, year }) => (
            <div
          key={title}
          className="flex items-start gap-5 rounded-xl border border-white/10 bg-[#121828] px-8 py-7 transition-colors hover:border-cyan-500"
        >
          <Icon className="mt-1 h-6 w-6 shrink-0 text-indigo-500" />

          <div>
            <h3 className="text-xl font-bold text-white">{title}</h3>
            <p className="mt-1 text-lg text-[#ADB7BE]">{institution}</p>
            <p className="mt-1 text-sm text-gray-500">{year}</p>
          </div>
        </div>
      ))}
    </div>
  ) : null}
</div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default About;