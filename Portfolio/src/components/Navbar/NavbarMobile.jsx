import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';

const NavbarMobile = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <nav className={[
      'md:hidden fixed top-6 left-1/2 transform -translate-x-1/2',
      'w-[90%] max-w-6xl bg-[#F2F2F2] shadow-md z-50',
      menuOpen ? 'rounded-3xl' : 'rounded-full',
    ].join(' ')}>
      <div className="flex items-center justify-between px-6 py-4">
        <Link to="/" className="flex-shrink-0" onClick={() => setMenuOpen(false)}>
          <img
            src="/logoRondZB.png"
            alt="Logo"
            className={'w-16 h-16 object-contain rounded-full border-1 border-[#5F0077]'}
          />

        </Link>

        <button
          onClick={toggleMenu}
          aria-label={menuOpen ? 'Sluit navigatiemenu' : 'Open navigatiemenu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          className={'text-[#333333] hover:text-[#5F0077] transition p-2'}
        >
          {menuOpen ? <FaTimes size={28} /> : <FaBars size={28} />}
        </button>
      </div>

      {menuOpen && (
        <div id="mobile-navigation" className="pb-6 px-6">
          <div className="flex flex-col items-center space-y-5 text-[#333333] font-medium text-lg">
            <Link
              to="/"
              className={[
                'w-full text-2xl text-center hover:text-[#5F0077] transition py-2',
                currentPath === '/' ? 'text-[#5F0077] font-semibold' : '',
              ].join(' ')}
              onClick={() => setMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/about"
              className={[
                'w-full text-2xl text-center hover:text-[#5F0077] transition py-2',
                currentPath === '/about' ? 'text-[#5F0077] font-semibold' : '',
              ].join(' ')}
              onClick={() => setMenuOpen(false)}
            >
              About
            </Link>
            <Link
              to="/projects"
              className={[
                'w-full text-2xl text-center hover:text-[#5F0077] transition py-2',
                currentPath === '/projects' ? 'text-[#5F0077] font-semibold' : '',
              ].join(' ')}
              onClick={() => setMenuOpen(false)}
            >
              Projects
            </Link>
            <Link
              to="/contact"
              className={[
                'w-full bg-[#5F0077] text-white font-semibold px-5 py-3',
                'rounded-full hover:bg-[#7A1499] transition text-center mt-2',
              ].join(' ')}
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default NavbarMobile;