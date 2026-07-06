import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const links = [
  {
    name: 'Home',
    href: '#home'
  },
  {
    name: 'About',
    href: '#about'
  },
  {
    name: 'Services',
    href: '#services'
  },
  {
    name: 'Gallery',
    href: '#gallery'
  },
  {
    name: 'Reviews',
    href: '#reviews'
  },
  {
    name: 'Areas',
    href: '#areas'
  },
  {
    name: 'Contact',
    href: '#contact'
  }];

  return (
    <motion.nav
      initial={{
        y: -100
      }}
      animate={{
        y: 0
      }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-[#050505]/90 backdrop-blur-md py-4 border-b border-zinc-800' : 'bg-transparent py-6'}`}>
      
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a
          href="#home"
          className="flex items-center gap-3">
          
          <img 
            src="/images/gallery/logojpg.jpg" 
            alt="Cloud Nine Balloons Logo" 
            className="h-10 w-10 rounded-full object-cover"
          />
          <span className="text-xl font-semibold tracking-wide text-white">
            CLOUD NINE
          </span>
        </a>

        <div className="hidden md:flex items-center space-x-8">
          {links.map((link) =>
          <a
            key={link.name}
            href={link.href}
            className={`text-sm transition-colors hover:text-amber-500 ${isScrolled ? 'text-white' : 'text-black'}`}>
            
              {link.name}
            </a>
          )}
          <a
            href="#contact"
            className="px-5 py-2 bg-amber-500 text-black text-sm font-medium rounded-full hover:bg-amber-400 transition-colors">
            
            Get a Quote
          </a>
        </div>

        <button
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {mobileMenuOpen &&
      <div className="md:hidden absolute top-full left-0 w-full bg-[#0A0A0A] border-b border-zinc-800 py-4 px-6 flex flex-col space-y-4">
          {links.map((link) =>
        <a
          key={link.name}
          href={link.href}
          onClick={() => setMobileMenuOpen(false)}
          className="text-zinc-300 hover:text-amber-500 transition-colors">
          
              {link.name}
            </a>
        )}
        </div>
      }
    </motion.nav>);

}