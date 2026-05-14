import React, { useState, useEffect } from 'react';
import { Menu as MenuIcon, X } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Locations', href: '#branches' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'glass-dark py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="group relative z-50 flex items-center gap-2 interactive">
          <span className={`text-2xl font-serif font-bold tracking-wider transition-colors duration-300 ${isScrolled || isMobileMenuOpen ? 'text-white' : 'text-bakery-black'}`}>
            LUMIÈRE
          </span>
          <span className={`text-xs uppercase tracking-widest ${isScrolled || isMobileMenuOpen ? 'text-bakery-gold' : 'text-bakery-brown'}`}>
            Bakery
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, idx) => (
            <a 
              key={idx} 
              href={link.href} 
              className={`text-sm font-medium uppercase tracking-wider relative group overflow-hidden interactive transition-colors duration-300 ${isScrolled ? 'text-white/80 hover:text-bakery-gold' : 'text-bakery-black/80 hover:text-bakery-gold'}`}
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-full h-[1px] bg-bakery-gold transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />
            </a>
          ))}
        </div>

        {/* Action Buttons Removed */}

        {/* Mobile Toggle */}
        <button 
          className={`md:hidden relative z-50 interactive p-2 ${isScrolled || isMobileMenuOpen ? 'text-white' : 'text-bakery-black'}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-bakery-black z-40 flex flex-col justify-center items-center transition-transform duration-700 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col items-center gap-8">
          {navLinks.map((link, idx) => (
            <a 
              key={idx} 
              href={link.href} 
              className="text-3xl font-serif text-white hover:text-bakery-gold transition-colors interactive"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}

        </div>
      </div>
    </nav>
  );
};
