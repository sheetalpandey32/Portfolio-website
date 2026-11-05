import Link from "next/link";

const NavLink = ({ href, title }) => {
   return(
    <Link href={href} className="block py-2 pl-3 pr-4 text-[#ADB7BE] text-lg font-semibold rounded md:p-0 transition-colors duration-300 hover:text-white ">
      {title}
    </Link>
   ) 
};

export default NavLink;