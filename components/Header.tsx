
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon, Briefcase } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_LINKS } from '../constants';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const location = useLocation();

  useEffect(() => {
    // Sync local state with document class on mount
    const checkDark = document.documentElement.classList.contains('dark');
    setIsDark(checkDark);

    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 20);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDarkMode = () => {
    const newDark = !isDark;
    setIsDark(newDark);
    if (newDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'glass border-b border-slate-200/50 dark:border-slate-800/50 shadow-sm' : 'bg-transparent'}`}>
      <div className={`hidden lg:flex justify-between items-center py-2.5 px-8 bg-slate-950 text-white text-[11px] font-medium tracking-wide transition-all duration-300 ${isScrolled ? 'h-0 overflow-hidden opacity-0 p-0' : 'h-10 opacity-100'}`}>
        <div className="container mx-auto flex justify-between">
          <div className="flex space-x-8">
            <span className="opacity-80">ISO 9001:2015 Certified</span>
            <span className="text-slate-600">|</span>
            <span className="opacity-80">Lic: B-0000/KOL/PART/1000+/5/0000/2026</span>
          </div>
          <div className="flex space-x-8">
            <a href="mailto:ceo.altareeq@gmail.com" className="opacity-80 hover:opacity-100 hover:text-indigo-400 transition-all flex items-center gap-2">ceo.altareeq@gmail.com</a>
            <span className="text-slate-600">|</span>
            <a href="tel:+919903956891" className="opacity-80 hover:opacity-100 hover:text-indigo-400 transition-all font-semibold">+91 99039 56891</a>
          </div>
        </div>
      </div>

      <div className={`container mx-auto px-6 flex items-center justify-between transition-all duration-500 ${isScrolled ? 'py-4' : 'py-6'}`}>
        <Link to="/" className="flex items-center space-x-3 group select-none">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform duration-300">
            <img
              src="https://ik.imagekit.io/ioktbcewp/tr:w-200,h-200,q-90,f-auto/ChatGPT%20Image%20Jan%2027,%202026,%2006_03_01%20PM.png"
              alt="Altareeq Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tighter text-slate-900 dark:text-white leading-none group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">ALTAREEQ</span>
            <span className="text-[10px] font-bold tracking-[0.2em] text-slate-500 dark:text-slate-400 uppercase mt-0.5 group-hover:text-indigo-500/70 transition-colors">Overseas Consultancy</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center space-x-6 lg:space-x-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium transition-all duration-200 hover:text-indigo-600 dark:hover:text-indigo-400 relative group ${location.pathname === link.path ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-600 dark:text-slate-300'
                }`}
            >
              {link.label}
              {location.pathname === link.path && (
                <motion.div layoutId="activeNav" className="absolute -bottom-1 left-0 right-0 h-0.5 bg-indigo-600 dark:bg-indigo-400 rounded-full" />
              )}
            </Link>
          ))}
          <div className="w-px h-6 bg-slate-200 dark:bg-slate-800 mx-2" />
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-500 dark:text-slate-400"
            aria-label="Toggle dark mode"
          >
            {isDark ? <Sun size={18} className="text-yellow-400" /> : <Moon size={18} />}
          </button>
          <Link
            to="/apply"
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-full text-sm font-semibold transition-all shadow-sm hover:shadow-indigo-500/20 flex items-center gap-2"
          >
            <Briefcase size={14} />
            Apply Now
          </Link>
        </nav>

        {/* Mobile menu button */}
        <div className="lg:hidden flex items-center space-x-4">
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-300"
            aria-label="Toggle dark mode"
          >
            {isDark ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} />}
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass border-t border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden"
          >
            <div className="flex flex-col p-6 space-y-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`text-lg font-semibold py-3 border-b border-slate-100 dark:border-slate-800 transition-colors ${location.pathname === link.path ? 'text-indigo-600' : 'text-slate-600 dark:text-slate-300'
                    }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/apply"
                onClick={() => setIsOpen(false)}
                className="bg-indigo-600 text-white text-center py-4 rounded-2xl font-bold shadow-lg mt-4 active:scale-95 transition-transform"
              >
                Apply for Job
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
