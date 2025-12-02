import { useState, useEffect } from 'react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleScroll = (e, targetId) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsMenuOpen(false);
    }
  };

  useEffect(() => {
    // Close menu when clicking outside
    const handleClickOutside = (e) => {
      if (isMenuOpen && !e.target.closest('nav')) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('click', handleClickOutside);
    return () => window.removeEventListener('click', handleClickOutside);
  }, [isMenuOpen]);

  return (
    <nav className="fixed top-0 w-full py-6 px-[5%] bg-space-dark/10 glass-effect z-[1000] flex justify-between items-center border-b border-purple-500/30">
      <div className="text-2xl font-bold text-gradient glow-effect">
        JABEZ HOSHIYA ELIZER
      </div>
      
      <ul
  className={`
    md:flex md:gap-8 md:static md:w-auto md:p-0 md:bg-transparent md:flex-row
    flex flex-col gap-6 list-none  bg-space-dark/95 transition-all duration-300 
    ${isMenuOpen ? "fixed right-0 top-[70px] w-full p-8 glass-effect" : "fixed -right-full top-[70px]"} 
  `}
>

        <li> 
          <a
            href="#home"
            onClick={(e) => handleScroll(e, 'home')}
            className="text-white no-underline transition-all duration-300 relative py-2 px-4 hover:text-space-blue hover:drop-shadow-[0_0_10px_rgba(0,242,254,0.8)] after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:w-0 after:h-0.5 after:bg-gradient-to-r after:from-space-blue after:to-space-lightblue after:transition-all after:duration-300 after:-translate-x-1/2 hover:after:w-full"
          >
            Home
          </a>
        </li>
        <li>
          <a
            href="#about"
            onClick={(e) => handleScroll(e, 'about')}
            className="text-white no-underline transition-all duration-300 relative py-2 px-4 hover:text-space-blue hover:drop-shadow-[0_0_10px_rgba(0,242,254,0.8)] after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:w-0 after:h-0.5 after:bg-gradient-to-r after:from-space-blue after:to-space-lightblue after:transition-all after:duration-300 after:-translate-x-1/2 hover:after:w-full"
          >
            About
          </a>
        </li>
        <li>
          <a
            href="#projects"
            onClick={(e) => handleScroll(e, 'projects')}
            className="text-white no-underline transition-all duration-300 relative py-2 px-4 hover:text-space-blue hover:drop-shadow-[0_0_10px_rgba(0,242,254,0.8)] after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:w-0 after:h-0.5 after:bg-gradient-to-r after:from-space-blue after:to-space-lightblue after:transition-all after:duration-300 after:-translate-x-1/2 hover:after:w-full"
          >
            Projects
          </a>
        </li>
        <li>
          <a
            href="#contact"
            onClick={(e) => handleScroll(e, 'contact')}
            className="text-white no-underline transition-all duration-300 relative py-2 px-4 hover:text-space-blue hover:drop-shadow-[0_0_10px_rgba(0,242,254,0.8)] after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:w-0 after:h-0.5 after:bg-gradient-to-r after:from-space-blue after:to-space-lightblue after:transition-all after:duration-300 after:-translate-x-1/2 hover:after:w-full"
          >
            Contact
          </a>
        </li>
      </ul>

      <button
        className="md:hidden flex flex-col gap-1.5 cursor-pointer"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-label="Toggle menu"
      >
        <div
          className={`w-6 h-0.5 bg-space-blue transition-all duration-300 glow-effect ${
            isMenuOpen ? 'rotate-45 translate-y-2' : ''
          }`}
        />
        <div
          className={`w-6 h-0.5 bg-space-blue transition-all duration-300 glow-effect ${
            isMenuOpen ? 'opacity-0' : ''
          }`}
        />
        <div
          className={`w-6 h-0.5 bg-space-blue transition-all duration-300 glow-effect ${
            isMenuOpen ? '-rotate-45 -translate-y-2' : ''
          }`}
        />
      </button>
    </nav>
  );
};

export default Navbar;

