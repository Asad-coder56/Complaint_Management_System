import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  FaHome,
  FaChartBar,
  FaInfoCircle,
  FaSignInAlt,
  FaUser,
  FaBars,
  FaTimes,
  FaBuilding,
  FaChartLine,
  FaPhoneAlt,
  FaArrowRight
} from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { sectionId: 'hero', label: 'Home', icon: <FaHome /> },
    { sectionId: 'features', label: 'Features', icon: <FaChartBar /> },
    { sectionId: 'how-it-works', label: 'How It Works', icon: <FaChartLine /> },
    { sectionId: 'departments', label: 'Departments', icon: <FaBuilding /> },
    { sectionId: 'about', label: 'About', icon: <FaInfoCircle /> },
    { sectionId: 'contact', label: 'Contact', icon: <FaPhoneAlt /> }
  ];

  const scrollToSection = (sectionId) => {
    setIsMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: sectionId } });
    } else {
      const element = document.getElementById(sectionId);
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (location.state?.scrollTo) {
      const element = document.getElementById(location.state.scrollTo);
      if (element) setTimeout(() => element.scrollIntoView({ behavior: 'smooth' }), 100);
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location, navigate]);

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-500 ${isScrolled
        ? 'bg-white/80 backdrop-blur-xl border-b border-gray-200/50 shadow-lg shadow-gray-200/20'
        : 'bg-white/95 border-b border-gray-100'
      }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 md:h-[4.5rem]">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center group" onClick={() => setIsMenuOpen(false)}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center justify-center w-10 h-10 md:w-11 md:h-11 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl shadow-lg shadow-blue-600/20 group-hover:shadow-blue-600/40 transition-all duration-300"
              >
                <FaBuilding className="h-5 w-5 text-white" />
              </motion.div>
              <div className="ml-3">
                <div className="flex items-center gap-2">
                  <span className="text-xl font-extrabold text-gray-900 tracking-tight">SCMS</span>
                  <span className="text-[10px] font-bold bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-2 py-0.5 rounded-full tracking-wider">
                    PRO
                  </span>
                </div>
                <div className="text-[11px] text-gray-400 font-medium -mt-0.5 hidden sm:block">
                  Smart Complaint Management
                </div>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.sectionId}
                onClick={() => scrollToSection(link.sectionId)}
                className="group relative px-3.5 py-2 text-sm font-medium rounded-xl transition-all duration-200 text-gray-600 hover:text-blue-600 hover:bg-blue-50/80"
              >
                <div className="flex items-center gap-2">
                  <span className="text-gray-400 group-hover:text-blue-500 transition-colors text-xs">
                    {link.icon}
                  </span>
                  {link.label}
                </div>
              </button>
            ))}
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/login"
              className="flex items-center px-5 py-2.5 text-sm font-semibold text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-xl transition-all duration-200 border border-gray-200/80"
            >
              <FaSignInAlt className="mr-2 text-xs" />
              Login
            </Link>
            <Link
              to="/register"
              className="group flex items-center px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-semibold rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-md shadow-blue-600/20 hover:shadow-lg hover:shadow-blue-600/30"
            >
              <FaUser className="mr-2 text-xs" />
              Register
              <FaArrowRight className="ml-2 text-xs group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl text-gray-600 hover:text-blue-600 hover:bg-gray-100 transition-all"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-gray-100 shadow-xl"
          >
            <div className="px-4 pt-3 pb-5 space-y-1">
              {navLinks.map((link) => (
                <button
                  key={link.sectionId}
                  onClick={() => scrollToSection(link.sectionId)}
                  className="flex items-center w-full px-4 py-3 rounded-xl text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-all"
                >
                  <span className="mr-3 text-gray-400">{link.icon}</span>
                  {link.label}
                </button>
              ))}

              <div className="pt-3 mt-2 border-t border-gray-100 space-y-2">
                <Link
                  to="/login"
                  className="flex items-center justify-center px-4 py-3 bg-gray-50 text-gray-700 text-sm font-semibold rounded-xl hover:bg-gray-100 border border-gray-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <FaSignInAlt className="mr-3" />
                  Login
                </Link>
                <Link
                  to="/register"
                  className="flex items-center justify-center px-4 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-semibold rounded-xl shadow-md"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <FaUser className="mr-3" />
                  Register
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;