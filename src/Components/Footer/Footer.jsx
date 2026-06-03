import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaEnvelope,
  FaMapMarkerAlt,
  FaBuilding,
  FaArrowRight,
  FaUniversity
} from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center mb-5">
              <div className="h-10 w-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20">
                <FaBuilding className="h-4.5 w-4.5 text-white" />
              </div>
              <div className="ml-3">
                <span className="text-lg font-extrabold tracking-tight">SCMS</span>
                <p className="text-xs text-gray-500 font-medium">Smart Complaint Management</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              AI-powered platform for efficient municipal service delivery, transparent complaint tracking, and data-driven governance.
            </p>
            <div className="flex gap-3">
              {[
                { icon: <FaFacebook />, href: '#' },
                { icon: <FaTwitter />, href: '#' },
                { icon: <FaInstagram />, href: '#' },
                { icon: <FaLinkedin />, href: '#' }
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="w-9 h-9 bg-white/5 hover:bg-blue-600 border border-white/10 hover:border-blue-600 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-300 mb-5">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { to: '/', label: 'Home' },
                { to: '/submit-complaint', label: 'Submit Complaint' },
                { to: '/track-complaint', label: 'Track Complaint' },
                { to: '/login', label: 'Login' },
                { to: '/register', label: 'Register' }
              ].map((link, i) => (
                <li key={i}>
                  <Link
                    to={link.to}
                    className="group flex items-center text-gray-400 hover:text-white text-sm transition-colors duration-200"
                  >
                    <FaArrowRight className="mr-2 text-[10px] text-gray-600 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-300 mb-5">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                  <FaEnvelope className="text-blue-400 text-xs" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium">Email</p>
                  <a href="mailto:kamalasad57@gmail.com" className="text-gray-400 hover:text-white text-sm transition-colors">
                    kamalasad57@gmail.com
                  </a>
                </div>
              </li>
              <li className="flex items-start">
                <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                  <FaMapMarkerAlt className="text-blue-400 text-xs" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium">Address</p>
                  <span className="text-gray-400 text-sm">University of Mianwali, Punjab, Pakistan</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-300 mb-5">Newsletter</h3>
            <p className="text-gray-400 mb-4 text-sm leading-relaxed">Subscribe to get updates about new features and services.</p>
            <div className="flex flex-col gap-2">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
              <button className="px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 rounded-xl text-sm font-semibold transition-all duration-300 shadow-lg shadow-blue-600/10">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 mt-12 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="text-sm text-gray-500">
              &copy; {currentYear} Smart Complaint Management System. All rights reserved.
            </p>
            <div className="flex items-center gap-2 text-xs text-gray-600">
              <FaUniversity className="text-gray-600" />
              <span>University of Mianwali • Final Year Project 2024</span>
              <span className="text-gray-700">|</span>
              <span className="font-mono text-gray-600">BSE-F22-M30, BSE-F22-M06, BSE-F22-M21</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;