import { useState } from 'react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('Home');

  const navItems = [
    'Home',
    'About Us',
    'Manufacturing Verticals & Infrastructure',
    'Products',
    'Contact Us'
  ];

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLinkClick = (item) => {
    setActiveLink(item);
    setIsMenuOpen(false);
  };

  return (
    <nav className="bg-black text-white h-[70px] shadow-md shadow-gray-900/50 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        {/* Logo/Brand */}
        <div className="flex items-center group cursor-pointer">
          <img 
            src="/assets/logo 1.png" 
            alt="Raghuvamsi Logo" 
            className="h-12 w-auto transition-all duration-300 group-hover:opacity-80"
          />
        </div>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => handleLinkClick(item)}
                className={`relative text-sm font-medium transition-all duration-300 ease-in-out hover:text-[#d1d1d1] ${
                  activeLink === item ? 'text-white' : 'text-white'
                } group`}
              >
                {item}
                {/* Underline animation */}
                <span
                  className={`absolute left-0 bottom-[-4px] h-[2px] bg-blue-400 transition-all duration-300 ease-in-out ${
                    activeLink === item
                      ? 'w-full'
                      : 'w-0 group-hover:w-full'
                  }`}
                ></span>
              </a>
            </li>
          ))}
        </ul>

        {/* Hamburger Menu Button (Mobile) */}
        <button
          onClick={toggleMenu}
          className="md:hidden flex flex-col justify-center items-center w-8 h-8 space-y-1.5 focus:outline-none z-50"
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-0.5 bg-white transition-all duration-300 ease-in-out ${
              isMenuOpen ? 'rotate-45 translate-y-2' : ''
            }`}
          ></span>
          <span
            className={`block w-6 h-0.5 bg-white transition-all duration-300 ease-in-out ${
              isMenuOpen ? 'opacity-0' : ''
            }`}
          ></span>
          <span
            className={`block w-6 h-0.5 bg-white transition-all duration-300 ease-in-out ${
              isMenuOpen ? '-rotate-45 -translate-y-2' : ''
            }`}
          ></span>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-black z-40 md:hidden transition-all duration-300 ease-in-out ${
          isMenuOpen
            ? 'opacity-100 visible'
            : 'opacity-0 invisible'
        }`}
      >
        <ul className="flex flex-col items-center justify-center h-full space-y-8">
          {navItems.map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => handleLinkClick(item)}
                className={`relative text-2xl font-medium transition-all duration-300 ease-in-out hover:text-[#d1d1d1] ${
                  activeLink === item ? 'text-white' : 'text-white'
                } group`}
              >
                {item}
                {/* Underline animation for mobile */}
                <span
                  className={`absolute left-0 bottom-[-4px] h-[2px] bg-blue-400 transition-all duration-300 ease-in-out ${
                    activeLink === item
                      ? 'w-full'
                      : 'w-0 group-hover:w-full'
                  }`}
                ></span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
