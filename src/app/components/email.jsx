"use client";
import React, { useState } from "react";
import { EnvelopeIcon } from "@heroicons/react/24/outline";
import GithubIcon from "../../../public/Images/github.png";
import LinkedinIcon from "../../../public/Images/linkedin.png";
import Link from "next/link";
import Image from "next/image";

const EmailSection = () => {
  const [emailSubmitted, setEmailSubmitted] = useState(false);

 const handleSubmit = async (e) => {
  e.preventDefault();

  const data = {
    name: e.target.name.value,
    email: e.target.email.value,
    message: e.target.message.value,
  };

  const JSONdata = JSON.stringify(data);
  const endpoint = "/api/send";

  const options = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSONdata,
  };

  const response = await fetch(endpoint, options);
  const resData = await response.json();

  if (response.status === 200) {
    console.log("Message sent.");
    setEmailSubmitted(true);
  }
};

  return (
    <section id="contact" className="relative bg-black py-12 md:py-16">
      <div className="container mx-auto flex flex-col items-center justify-center px-4 text-center md:col-span-2">
        <h2 className="mb-2 text-4xl font-extrabold text-white bg-clip-text text-transparent">
          Contact
          <span className="mx-auto mt-2 block h-1 w-16 rounded-full bg-gradient-to-r from-blue-300 to-cyan-600"></span>
        </h2>
      </div>
       <div className="relative mx-auto my-4 grid max-w-5xl gap-10 py-12 md:my-6 md:grid-cols-2 md:gap-12 md:py-16 items-start">
          <div className="bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-900 to-transparent rounded-full h-80 w-80 z-0 blur-lg absolute top-3/4 -left-4 transform -translate-x-1/2 -translate-1/2"></div>
      <div className="z-10">
        <h5 className="text-xl font-bold text-white my-2">
          Let&apos;s Connect
        </h5>
        <p className="text-[#ADB7BE] text-md mb-4 max-w-md">
          {" "}
          I&apos;m currently looking for new opportunities, my inbox is always
          open. Whether you have a question or just want to say hi, I&apos;ll
          try my best to get back to you!
        </p>
             
        <div className="socials flex flex-row gap-2">
          <Link href="https://github.com/sheetalpandey32" className="h-8 w-8 overflow-hidden rounded-full">
            <Image src={GithubIcon} alt="Github Icon" width={32} height={32} className="h-full w-full rounded-full object-cover" />
          </Link>
          <Link href="https://linkedin.com/in/shital-pandey-9500722b4" className="h-8 w-8 overflow-hidden rounded-full">
            <Image src={LinkedinIcon} alt="Linkedin Icon" width={32} height={32} className="h-full w-full rounded-full object-cover" />
          </Link>
          <Link
            href="mailto:sheetalpandey32@gmail.com"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#121828]"
            aria-label="Send email"
          >
            <EnvelopeIcon className="h-5 w-5" />
          </Link>
        </div>
      </div>
     <div className="w-full max-w-xl rounded-xl border border-white/10 bg-[#121828] p-8">
  {emailSubmitted ? (
    <p className="mt-2 text-sm text-green-500">Email sent successfully!</p>
  ) : (
    <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="name" className="mb-2 block text-base font-semibold text-white">
          Name
        </label>
        <input
          name="name"
          type="text"
          id="name"
          required
          className="block w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-3 text-base text-gray-100 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          placeholder="Your name"
        />
      </div>

      <div>
        <label htmlFor="email" className="mb-2 block text-base font-semibold text-white">
          Email
        </label>
        <input
          name="email"
          type="email"
          id="email"
          required
          className="block w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-3 text-base text-gray-100 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          placeholder="Your email"
        />
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-base font-semibold text-white">
          Message
        </label>
        <textarea
          name="message"
          id="message"
          rows={5}
          required
          className="block w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-3 text-base text-gray-100 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          placeholder="Your message"
        />
      </div>

      <button
        type="submit"
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#5F46D1] px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-[#4f38b8]"
      >
        <EnvelopeIcon className="h-5 w-5" />
        Send Message
      </button>
    </form>
        )}
      </div>
      </div>
    </section>
  );
};

export default EmailSection;