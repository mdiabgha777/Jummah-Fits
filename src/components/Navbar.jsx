import React, { useState } from 'react';
import logo from '../assets/Logo.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-white shadow-lg z-50 px-6 md:px-20 py-4">
      <div className="flex justify-between items-center">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-2">
          <img src={logo} alt="Jummah Fits Logo" className="w-20 h-20 object-contain" />
          <span className="font-serif text-xl font-bold text-black hidden sm:inline">
            JUMMAH FITS
          </span>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex gap-8 text-md font-medium text-gray-700">
          <a href="#home" className="hover:text-gold transition">Home</a>
          <a href="#collection" className="hover:text-gold transition">Collection</a>
          <a href="#about" className="hover:text-gold transition">About</a>
          <a href="#contact" className="hover:text-gold transition">Contact</a>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden flex items-center focus:outline-none cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <svg
            className="w-6 h-6 text-gray-800"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-4 flex flex-col gap-4 text-center text-gray-800 font-medium">
          <a
            href="#home"
            className="hover:text-gold transition"
            onClick={() => setIsOpen(false)}
          >
            Home
          </a>
          <a
            href="#featured"
            className="hover:text-gold transition"
            onClick={() => setIsOpen(false)}
          >
            Featured
          </a>
          <a
            href="#about"
            className="hover:text-gold transition"
            onClick={() => setIsOpen(false)}
          >
            About
          </a>
          <a
            href="#contact"
            className="hover:text-gold transition"
            onClick={() => setIsOpen(false)}
          >
            Contact
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;