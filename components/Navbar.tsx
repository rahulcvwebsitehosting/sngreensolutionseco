import React, { useState, useEffect } from 'react';
import { Menu, X, Leaf } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Mission', id: 'mission' },
    { name: 'Product', id: 'product' },
    { name: 'Roadmap', id: 'roadmap' },
    { name: 'Team', id: 'team' },
    { name: 'Process', id: 'process' },
    { name: 'Specs', id: 'specs' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    e.stopPropagation(); 
    
    if (targetId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsOpen(false);
  };

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-sm shadow-md py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
        {/* Logo */}
        <a 
          href="#" 
          className="flex items-center gap-2 group" 
          onClick={(e) => handleNavClick(e, 'home')}
        >
          <div className="bg-sn-forest p-2 rounded-full text-white group-hover:bg-sn-success transition-colors">
            <Leaf size={24} />
          </div>
          <div className="flex flex-col">
            <span className={`font-heading font-bold text-lg leading-tight ${scrolled ? 'text-sn-dark' : 'text-sn-dark md:text-white'}`}>
              SN Green
            </span>
            <span className={`font-heading font-semibold text-xs tracking-wider ${scrolled ? 'text-sn-slate' : 'text-sn-slate md:text-gray-200'}`}>
              SOLUTIONS
            </span>
          </div>
        </a>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={`#${link.id}`}
              onClick={(e) => handleNavClick(e, link.id)}
              className={`text-sm font-medium hover:text-sn-success transition-colors cursor-pointer ${
                scrolled ? 'text-sn-slate' : 'text-gray-100'
              }`}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, 'contact')}
            className="px-5 py-2 rounded-full bg-sn-forest text-white font-semibold text-sm hover:bg-sn-success transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 cursor-pointer"
          >
            Partner With Us
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`lg:hidden p-2 rounded-md ${
            scrolled ? 'text-sn-dark' : 'text-white bg-black/20 backdrop-blur-sm'
          }`}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl lg:hidden flex flex-col"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className="px-6 py-4 text-sn-dark font-medium border-b border-gray-100 hover:bg-sn-white hover:text-sn-forest transition-colors cursor-pointer"
              >
                {link.name}
              </a>
            ))}
            <div className="p-6">
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, 'contact')}
                className="block w-full text-center py-3 rounded-lg bg-sn-forest text-white font-bold hover:bg-sn-success cursor-pointer"
              >
                Partner With Us
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;