import React, { useState, useEffect } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  FaHome,
  FaExclamationCircle,
  FaUserCircle,
  FaSignOutAlt,
  FaBars,
  FaTimes,
  FaShieldAlt
} from 'react-icons/fa';
import { useAPI } from '../Context/AuthContext';

const StaffSidebar = () => {
  const { logout, user, getDepartmentComplaints } = useAPI();
  const [isMobile, setIsMobile] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [counts, setCounts] = useState({ complaints: 0 });
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      setSidebarOpen(!mobile);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const complaintsData = await getDepartmentComplaints();
        // complaintsData should be an array of complaints
        setCounts({
          complaints: complaintsData?.length || 0,
        });
      } catch (err) {
        console.error('Failed to fetch sidebar counts', err);
      }
    };
    fetchCounts();
  }, [getDepartmentComplaints]);

  const menuGroups = [
    {
      label: 'Main',
      items: [
        { path: 'dashboard', icon: <FaHome />, label: 'Dashboard', badge: null },
        { path: 'department-complaints', icon: <FaExclamationCircle />, label: 'Complaints', badge: counts.complaints },
      ]
    },
    {
      label: 'Settings',
      items: [
        { path: 'profile', icon: <FaUserCircle />, label: 'Profile', badge: null },
      ]
    }
  ];

  const getInitials = (name) =>
    name?.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2) || 'ST';

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      {/* Mobile toggle */}
      {isMobile && (
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="fixed top-3 left-3 z-50 bg-gradient-to-br from-blue-600 to-indigo-600 text-white p-2 rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 transition-shadow"
        >
          {sidebarOpen ? <FaTimes size={16} /> : <FaBars size={16} />}
        </button>
      )}

      {/* Backdrop */}
      {isMobile && sidebarOpen && (
        <div
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:sticky top-0 left-0 z-40 h-screen
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          w-64 bg-white border-r border-slate-100 shadow-xl shadow-slate-900/5
          flex flex-col transition-transform duration-200
        `}
      >
        {/* Logo / Brand */}
        <div className="p-4 md:p-5 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 md:w-10 md:h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-md shadow-blue-500/25">
              <FaShieldAlt className="text-white text-sm md:text-base" />
            </div>
            <div>
              <h2 className="text-base md:text-lg font-bold text-slate-900">Staff Portal</h2>
              <p className="text-xs text-slate-400 font-medium hidden sm:block">Smart Complaint System</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 md:p-4 space-y-5 overflow-y-auto">
          {menuGroups.map((group) => (
            <div key={group.label}>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-3 mb-2 hidden md:block">
                {group.label}
              </p>
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const isActive = location.pathname.includes(item.path);
                  return (
                    <NavLink
                      key={item.path}
                      to={`/staff/${item.path}`}
                      end={item.path === 'dashboard'}
                      className={({ isActive }) =>
                        `flex items-center justify-between px-3 py-2.5 rounded-xl transition-all group ${isActive
                          ? 'bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 shadow-sm shadow-blue-100'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                        }`
                      }
                      onClick={() => isMobile && setSidebarOpen(false)}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`text-sm transition-colors ${isActive
                              ? 'text-blue-600'
                              : 'text-slate-400 group-hover:text-slate-600'
                            }`}
                        >
                          {React.cloneElement(item.icon, { size: 15 })}
                        </span>
                        <span className="font-semibold text-sm">{item.label}</span>
                      </div>
                      {item.badge !== null && item.badge > 0 && (
                        <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-0.5 rounded-full min-w-[22px] text-center">
                          {item.badge}
                        </span>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* User / Logout */}
        <div className="p-3 md:p-4 border-t border-slate-100">
          <div className="flex items-center justify-between px-2 py-2">
            <div className="flex items-center gap-2 md:gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-md shadow-blue-500/20">
                <span className="text-white font-bold text-xs">
                  {user?.name ? getInitials(user.name) : 'ST'}
                </span>
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-bold text-slate-900 truncate max-w-[110px]">{user?.name || 'Staff User'}</p>
                <p className="text-xs text-slate-400 font-medium capitalize">{user?.role || 'Staff'}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors"
              title="Logout"
            >
              <FaSignOutAlt size={15} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default StaffSidebar;
