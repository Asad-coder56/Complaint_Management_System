// DashboardNavbar.jsx (same as before, but removed badge)
import React, { useState } from 'react';
import { FaBell, FaSearch, FaCalendarAlt, FaUserCircle } from 'react-icons/fa';
import { useAPI } from '../Context/AuthContext';

const DashboardNavbar = ({ role }) => {
  const { user } = useAPI();
  const [searchQuery, setSearchQuery] = useState('');

  const formatDate = () => {
    const now = new Date();
    return now.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const getRoleTitle = () => {
    switch(role) {
      case 'citizen': return 'Citizen Portal';
      case 'staff': return 'Staff Portal';
      case 'admin': return 'Admin Portal';
      default: return 'User Portal';
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-gray-200">
      <div className="px-3 sm:px-4 md:px-6 py-3">
        <div className="flex items-center justify-between">
          {/* Left Section - Title, Date & Search */}
          <div className="flex items-center space-x-3 md:space-x-6 flex-1">
            <div className="md:hidden">
              <h1 className="text-sm font-semibold text-gray-900">{getRoleTitle()}</h1>
            </div>
            
            <div className="hidden md:flex items-center space-x-2 text-gray-600">
              <FaCalendarAlt className="text-gray-400 text-sm md:text-base" />
              <span className="text-xs md:text-sm font-medium">{formatDate()}</span>
            </div>
            
            <div className="flex-1 max-w-xs md:max-w-sm lg:max-w-md">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search complaints, users, or departments..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-8 md:pl-10 pr-3 md:pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg 
                           focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 
                           text-sm text-gray-800 placeholder-gray-500 transition-all"
                />
                <FaSearch className="absolute left-2.5 md:left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm md:text-base" />
              </div>
            </div>
          </div>

          {/* Right Section - Icons & Profile */}
          <div className="flex items-center space-x-2 md:space-x-4 ml-3">
            <button className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
              <FaBell className="text-base md:text-lg" />
            </button>

            <div className="md:hidden flex items-center text-gray-600">
              <FaCalendarAlt className="text-gray-400 mr-1" />
              <span className="text-xs">
                {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </span>
            </div>

            <div className="flex items-center space-x-2 md:space-x-3 pl-2 md:pl-4 border-l border-gray-200">
              <div className="text-right hidden md:block">
                <p className="text-sm font-medium text-gray-900">
                  {user?.name || 'User Name'}
                </p>
                <p className="text-xs text-gray-500 capitalize">
                  {role || 'User'}
                </p>
              </div>
              <button className="flex items-center space-x-1 md:space-x-2 text-gray-700 hover:text-gray-900">
                <div className="w-7 h-7 md:w-8 md:h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  {user?.avatar ? (
                    <img 
                      src={user.avatar} 
                      alt={user.name} 
                      className="w-full h-full rounded-full"
                    />
                  ) : (
                    <FaUserCircle className="text-blue-600 text-base md:text-lg" />
                  )}
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashboardNavbar;