import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center py-6 px-10  mx-auto w-full z-50 relative">
      <NavLink to="/" className="text-[22px]  text-black">INJI SO</NavLink>
      <div className="flex gap-10 items-center">
        <NavLink
          to="/"
          className="text-[20px]  font-semibold text-black hover:opacity-70 transition-opacity"
        >
          Home
        </NavLink>
        <NavLink
          NavLink
          to="/filmography"
          className="text-[20px]  text-black hover:opacity-70 transition-opacity"
        >
          Filmography
        </NavLink>
        <NavLink
          to="/about"
          className="text-[20px]  text-black hover:opacity-70 transition-opacity"
        >
          About
        </NavLink>
        <NavLink
          to="/skills"
          className="text-[20px]  text-black hover:opacity-70 transition-opacity"
        >
          Skills
        </NavLink>
      </div>
      <div className="h-px bg-black w-full absolute bottom-0 left-0  mx-7 "></div>
    </nav>
  );
};

export default Navbar;
