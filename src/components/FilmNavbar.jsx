
import { NavLink } from 'react-router-dom'

const FilmNavbar = () => {
  return (
    <nav className="absolute top-0 left-0 w-full z-50 px-6 md:px-12 py-6">
        <div className="flex justify-between items-center text-white pb-6 border-b border-white">
          {/* Logo */}
          <NavLink to="/" className="text-[22px]  tracking-[0.15em] uppercase">
            Inji So
          </NavLink>
          
          {/* Links */}
          <ul className="flex space-x-8 text-[20px] font-light tracking-wide">
            <NavLink to="/" className="hover:text-gray-300 cursor-pointer transition-colors">Home</NavLink>
            <NavLink to="/filmography" className=" hover:text-gray-300 cursor-pointer transition-colors">Filmography</NavLink>
            <NavLink to="/about" className="hover:text-gray-300 cursor-pointer transition-colors">About</NavLink>
            <NavLink to="/skills" className="hover:text-gray-300 cursor-pointer transition-colors">Skills</NavLink>
          </ul>
        </div>
      </nav>
  )
}

export default FilmNavbar