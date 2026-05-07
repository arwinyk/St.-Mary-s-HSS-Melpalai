import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Academics', path: '/academics' },
    { name: 'Admissions', path: '/admissions' },
    { name: 'Contact', path: '/contact' },
  ];

  // Close menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  return (
    <>
      <nav className="sticky top-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 md:gap-3">
            <img src="/st-marys-logo.png" alt="St. Mary's Higher Secondary School Logo" className="h-8 md:h-12 w-auto object-contain" />
            <span className="hidden sm:block font-headline font-black text-blue-900 text-lg md:text-xl tracking-tighter">St. Mary's Melpalai</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`font-headline font-bold tracking-tight py-1 transition-colors duration-300 ${
                  location.pathname === link.path
                    ? 'text-blue-900 border-b-2 border-amber-500'
                    : 'text-slate-600 hover:text-amber-600'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTA + Mobile Menu Button */}
          <div className="flex items-center gap-2 md:gap-4">
            <Link to="/admissions" className="bg-primary text-white px-4 md:px-6 py-2 md:py-2.5 rounded-full font-bold text-xs md:text-sm shadow-md hover:shadow-lg lift-on-hover">
              Apply Now
            </Link>
            <button
              onClick={() => setIsMenuOpen(true)}
              className="md:hidden p-2 text-blue-900 flex items-center justify-center"
              aria-label="Open menu"
            >
              <span className="material-symbols-outlined text-2xl">menu</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 z-[55] bg-black/40 backdrop-blur-sm transition-opacity duration-300"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-[280px] sm:w-80 z-[60] bg-white shadow-2xl"
            >
              <div className="flex flex-col h-full">
                <div className="p-6 border-b border-slate-50 flex items-center justify-between">
                  <span className="text-xl font-black text-blue-900 font-headline">St. Mary's School</span>
                  <button
                    onClick={() => setIsMenuOpen(false)}
                    className="p-2 text-slate-400 hover:text-blue-900 transition-colors"
                    aria-label="Close menu"
                  >
                    <span className="material-symbols-outlined">close</span>
                  </button>
                </div>
                <nav className="flex-grow p-4 space-y-1 overflow-y-auto">
                  {navLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      className={`flex items-center gap-3 p-3 rounded-xl font-bold transition-colors ${
                        location.pathname === link.path
                          ? 'bg-blue-50 text-blue-900'
                          : 'text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <span className="material-symbols-outlined text-xl">
                        {link.name === 'Home' ? 'home' : 
                         link.name === 'About' ? 'info' : 
                         link.name === 'Academics' ? 'school' : 
                         link.name === 'Admissions' ? 'edit_note' : 'mail'}
                      </span>
                      {link.name}
                    </Link>
                  ))}
                </nav>
                <div className="p-6 mt-auto border-t border-slate-50">
                  <Link
                    to="/admissions"
                    className="block w-full bg-primary text-white text-center py-4 rounded-xl font-bold shadow-lg shadow-primary/20"
                  >
                    Apply Now
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
