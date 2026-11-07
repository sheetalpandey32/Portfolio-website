import Link from "next/link";

const NavLink = ({ href, title }) => {
  return (
    <Link
      href={href}
      className="block rounded py-2 pl-3 pr-4 text-lg font-semibold text-neutral-600 transition-colors duration-300 hover:text-black md:p-0 dark:text-[#ADB7BE] dark:hover:text-white"
    >
      {title}
    </Link>
  );
};

export default NavLink;