import React from "react";

const Footer = () => {
  return (
    <footer className="footer z-10 border-t border-neutral-300 bg-white text-neutral-900 transition-colors dark:border-[#33353F] dark:bg-black dark:text-white">
      <div className="container flex justify-between p-6">
        <span className="ml-12 text-xl font-bold">Sheetal Pandey</span>
        <p className="mr-5 text-neutral-600 dark:text-white">All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;