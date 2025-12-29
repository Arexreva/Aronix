
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menus', path: '/menus' },
    { name: 'Locations', path: '/locations' },
    { name: 'About', path: '/about' },
    { name: 'Gallery', path: '/gallery' },
  ];

  return (
    <nav className="bg-white/90 backdrop-blur-md sticky top-0 z-50 border-b border-[#E6E0D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <span className="text-2xl font-bold serif-font text-[#B34D2E]">🐔 Hen Mother</span>
              <span className="hidden sm:inline-block text-xs uppercase tracking-widest font-semibold mt-1">Cookhouse</span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-[#B34D2E] ${
                  location.pathname === link.path ? 'text-[#B34D2E] border-b-2 border-[#B34D2E]' : 'text-[#6B6159]'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              to="/locations" 
              className="bg-[#B34D2E] text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-[#8F3D25] transition-all shadow-sm"
            >
              Visit Us
            </Link>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-[#6B6159] hover:text-[#B34D2E] focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-[#E6E0D9] animate-in slide-in-from-top duration-300">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 text-base font-medium text-[#6B6159] hover:text-[#B34D2E]"
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/locations"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 text-base font-bold text-[#B34D2E]"
            >
              Visit Us
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
