import React, { useEffect } from 'react';
import { Moon, Sun, Handshake } from 'lucide-react';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Navbar = ({ darkMode, toggleDarkMode }) => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true, easing: 'ease-out-cubic' });
  }, []);

  return (
    <nav className="flex justify-between items-center py-6 px-4 lg:px-6 max-w-7xl mx-auto w-full">
      <Link to={'/'}>
        <div data-aos="fade-down" className="text-2xl font-bold cursor-pointer hover:text-orange-500
                transition-colors duration-300
                after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-orange-500 after:transition-all after:duration-300
                hover:after:w-full">
          Jeewantha
        </div>
      </Link>

      <div className="hidden md:flex space-x-8">
        {['/', '/about', '/works', '/contact'].map((path, i) => {
          const name = path === '/' ? 'Home' : path.replace('/', '').charAt(0).toUpperCase() + path.slice(2);
          return (
            <Link
              key={path}
              to={path}
              data-aos="fade-up"
              data-aos-delay={i * 100 + 100}
              className={`
                relative
                ${darkMode ? 'text-white' : 'text-gray-900'}
                hover:text-orange-500
                transition-colors duration-300
                after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-orange-500 after:transition-all after:duration-300
                hover:after:w-full
              `}
            >
              {name}
            </Link>
          );
        })}
      </div>

      <div className="flex items-center space-x-4">
        <button
          onClick={toggleDarkMode}
          data-aos="zoom-in"
          className="p-2 rounded-full hover:bg-orange-500/20 transition-colors cursor-pointer"
          aria-label="Toggle Dark Mode"
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <Link
          to="/contact"
          data-aos="zoom-in"
          data-aos-delay="100"
          className={`px-4 py-2 rounded-full transition duration-300 flex items-center justify-center gap-2 border ${
            darkMode
              ? 'bg-transparent border-white text-white hover:bg-orange-500 hover:text-white'
              : 'bg-transparent border-gray-900 text-gray-900 hover:bg-orange-500 hover:text-white'
          }`}
        >
          <Handshake size={18} />
          Hire Me
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
