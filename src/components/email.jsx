"use client";
import React, { useState, useRef } from "react";
import { EnvelopeIcon } from "@heroicons/react/24/outline";
import GithubIcon from "../../public/Images/github.png";
import LinkedinIcon from "../../public/Images/linkedin.png";
import Link from "next/link";
import Image from "next/image";
import emailjs from "@emailjs/browser";

const labelClass =
  "mb-2 block text-base font-semibold text-neutral-900 dark:text-white";
const fieldClass =
  "block w-full rounded-lg border border-neutral-300 bg-white px-4 py-3 text-base text-neutral-900 placeholder-neutral-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-400";

const EmailSection = () => {
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle");

  const sendEmail = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
        formRef.current,
        { publicKey: process.env.NEXT_PUBLIC_EMAILJS_USER_ID }
      );
      setStatus("success");
      formRef.current?.reset();
  } catch (error) {
  console.error("EmailJS message:", error?.message);
  console.error("EmailJS full error:", error);
  console.log("Env check:", {
    service: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
    template: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
    key: process.env.NEXT_PUBLIC_EMAILJS_USER_ID,
  });
  
  setStatus("error");
}
  };

  return (
    <section
      id="contact"
      className="relative bg-white py-12 text-neutral-900 transition-colors dark:bg-black dark:text-white md:py-16"
    >
      <div className="container mx-auto flex flex-col items-center justify-center px-4 text-center md:col-span-2">
        <h2 className="mb-2 text-4xl font-extrabold text-neutral-900 dark:text-white">
          Contact
          <span className="mx-auto mt-2 block h-1 w-16 rounded-full bg-gradient-to-r from-blue-500 to-cyan-700 dark:from-blue-300 dark:to-cyan-600"></span>
        </h2>
      </div>

      <div className="relative mx-auto my-4 grid max-w-5xl items-start gap-10 py-12 md:my-6 md:grid-cols-2 md:gap-12 md:py-16">
        <div className="absolute top-3/4 -left-4 z-0 hidden h-80 w-80 -translate-x-1/2 -translate-y-1/2 transform rounded-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-900 to-transparent blur-lg dark:block"></div>

        <div className="z-10">
          <h5 className="my-2 text-xl font-bold text-neutral-900 dark:text-white">
            Let&apos;s Connect
          </h5>
          <p className="text-md mb-4 max-w-md text-neutral-600 dark:text-[#ADB7BE]">
            I&apos;m currently looking for new opportunities, my inbox is always
            open. Whether you have a question or just want to say hi, I&apos;ll
            try my best to get back to you!
          </p>

          <div className="socials flex flex-row gap-2">
            <Link
              href="https://github.com/sheetalpandey32"
              target="_blank"
              rel="noopener noreferrer"
              className="h-8 w-8 overflow-hidden rounded-full"
            >
              <Image
                src={GithubIcon}
                alt="Github Icon"
                width={32}
                height={32}
                className="h-full w-full rounded-full object-cover"
              />
            </Link>
            <Link
              href="https://linkedin.com/in/shital-pandey-9500722b4"
              target="_blank"
              rel="noopener noreferrer"
              className="h-8 w-8 overflow-hidden rounded-full"
            >
              <Image
                src={LinkedinIcon}
                alt="Linkedin Icon"
                width={32}
                height={32}
                className="h-full w-full rounded-full object-cover"
              />
            </Link>
            <Link
              href="mailto:shitalpandey940@gmail.com"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-900 text-white dark:bg-white dark:text-[#121828]"
              aria-label="Send email"
            >
              <EnvelopeIcon className="h-5 w-5" />
            </Link>
          </div>
        </div>

        <div className="z-10 w-full max-w-xl rounded-xl border border-neutral-200 bg-slate-50 p-8 dark:border-white/10 dark:bg-[#121828]">
          {status === "success" ? (
            <div>
              <p className="mt-2 text-sm text-green-600 dark:text-green-500">
                Email sent successfully!
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-4 text-sm font-semibold text-[#5F46D1] underline dark:text-indigo-300"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form
              className="flex flex-col gap-5"
              onSubmit={sendEmail}
              ref={formRef}
            >
              <div>
                <label htmlFor="name" className={labelClass}>
                  Name
                </label>
                <input
                  name="name"
                  type="text"
                  id="name"
                  required
                  className={fieldClass}
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className={labelClass}>
                  Email
                </label>
                <input
                  name="email"
                  type="email"
                  id="email"
                  required
                  className={fieldClass}
                  placeholder="Your email"
                />
              </div>

              <div>
                <label htmlFor="message" className={labelClass}>
                  Message
                </label>
                <textarea
                  name="message"
                  id="message"
                  rows={5}
                  required
                  className={fieldClass}
                  placeholder="Your message"
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#5F46D1] px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-[#4f38b8] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <EnvelopeIcon className="h-5 w-5" />
                {status === "sending" ? "Sending..." : "Send Message"}
              </button>

              {status === "error" && (
                <p className="mt-2 text-sm text-red-600 dark:text-red-500">
                  Error sending email. Please try again later.
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default EmailSection;