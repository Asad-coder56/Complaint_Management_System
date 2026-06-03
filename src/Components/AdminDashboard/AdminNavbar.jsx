import React, { useState } from 'react';
import { FaBell, FaSearch, FaCalendarAlt, FaUserCircle, FaShieldAlt } from 'react-icons/fa';
import { useAPI } from '../Context/AuthContext';

const AdminNavbar = () => {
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

  const getInitials = (name) =>
    name?.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2) || 'AD';

  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-xl border-b border-slate-100 shadow-sm shadow-blue-500/5">
      <div className="px-3 sm:px-4 md:px-6 py-3">
        <div className="flex items-center justify-between gap-3">
          {/* Left: date + search */}
          <div className="flex items-center gap-4 flex-1 min-w-0">
            <div className="hidden md:flex items-center gap-2 text-slate-500 shrink-0">
              <FaCalendarAlt className="text-blue-400 text-sm" />
              <span className="text-xs font-semibold">{formatDate()}</span>
            </div>

            <div className="flex-1 max-w-sm">
              <div className="relative group">
                <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm group-focus-within:text-blue-500 transition-colors" />
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all font-medium"
                />
              </div>
            </div>
          </div>

          {/* Right: bell + profile */}
          <div className="flex items-center gap-2 md:gap-3">
            <button className="relative p-2 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors">
              <FaBell className="text-base md:text-lg" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-blue-500 rounded-full ring-2 ring-white" />
            </button>

            <div className="flex items-center gap-2 md:gap-3 pl-2 md:pl-3 border-l border-slate-100">
              <div className="text-right hidden md:block">
                <p className="text-sm font-bold text-slate-900">{user?.name || 'Admin User'}</p>
                <p className="text-xs text-slate-400 capitalize font-medium">{user?.role || 'Super Admin'}</p>
              </div>
              <div className="w-8 h-8 md:w-9 md:h-9 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-md shadow-blue-500/25">
                {user?.avatar ? (
                  <img src={user.avatar} alt={user.name} className="w-full h-full rounded-xl object-cover" />
                ) : (
                  <span className="text-white font-bold text-xs md:text-sm">
                    {user?.name ? getInitials(user.name) : 'AD'}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default AdminNavbar;