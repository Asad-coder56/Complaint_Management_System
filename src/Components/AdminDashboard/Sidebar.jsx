import React, { useState, useEffect } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { 
  FaHome, 
  FaExclamationCircle, 
  FaUsers, 
  FaBuilding, 
  FaChartBar, 
  FaUser,
  FaMapMarkerAlt,
  FaFilter,
  FaSignOutAlt,
  FaBars,
  FaTimes,
  FaEye,
  FaRobot,
  FaTasks,
  FaChevronRight
} from 'react-icons/fa';
import { useAPI } from '../Context/AuthContext';

const Sidebar = ({ role }) => {
  const { logout, user, getStaffDashboard } = useAPI();
  const [isMobile, setIsMobile] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [staffStats, setStaffStats] = useState({ totalAssigned: 0 });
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
    if (role === 'staff') {
      const fetchStaffStats = async () => {
        try {
          const data = await getStaffDashboard();
          setStaffStats({ totalAssigned: data.stats.totalAssigned });
        } catch (err) {
          console.error('Failed to fetch staff stats', err);
        }
      };
      fetchStaffStats();
    }
  }, [role, getStaffDashboard]);

  const getMenuItems = () => {
    const baseItems = [
      { path: 'dashboard', icon: <FaHome />, label: 'Dashboard', badge: null }
    ];

    switch(role) {
      case 'citizen':
        return [
          ...baseItems,
          { path: 'complaints', icon: <FaExclamationCircle />, label: 'My Complaints', badge: null },
          { path: 'submit-complaint', icon: <FaRobot />, label: 'AI Complaint', badge: null },
          { path: 'track-complaint', icon: <FaEye />, label: 'Track Complaint', badge: null },
          { path: 'profile', icon: <FaUser />, label: 'Profile', badge: null },
        ];
      
      case 'staff':
        return [
          ...baseItems,
          { path: 'department-complaints', icon: <FaTasks />, label: 'Assigned Complaints', badge: staffStats.totalAssigned },
          { path: 'profile', icon: <FaUser />, label: 'Profile', badge: null },
        ];
      
      case 'admin':
        // Admin items will be in AdminSidebar
        return baseItems;
      
      default:
        return baseItems;
    }
  };

  const menuItems = getMenuItems();

  const getInitials = (name) => {
    return name
      ?.split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2) || 'US';
  };

  const getRoleTitle = () => {
    switch(role) {
      case 'citizen': return 'Citizen Portal';
      case 'staff': return 'Staff Portal';
      case 'admin': return 'Admin Portal';
      default: return 'User Portal';
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      {/* Mobile Toggle Button */}
      {isMobile && (
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="fixed top-3 left-3 z-50 bg-blue-600 text-white p-2 rounded-lg shadow-md hover:bg-blue-700 transition-colors"
        >
          {sidebarOpen ? <FaTimes size={16} /> : <FaBars size={16} />}
        </button>
      )}

      {/* Sidebar Backdrop for Mobile */}
      {isMobile && sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-40 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:sticky top-0 left-0 z-40 h-screen
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'} 
        w-64 bg-white border-r border-gray-200
        flex flex-col transition-transform duration-200
      `}>
        {/* Sidebar Header */}
        <div className="p-4 md:p-5 border-b border-gray-100">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 md:w-10 md:h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-semibold text-base md:text-lg">SC</span>
            </div>
            <div>
              <h2 className="text-base md:text-lg font-semibold text-gray-900">{getRoleTitle()}</h2>
              <p className="text-xs text-gray-500 hidden sm:block">Smart Complaint System</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 md:p-4 space-y-1 overflow-y-auto">
          <div className="mb-3 md:mb-4">
            <p className="text-xs font-medium text-gray-400 uppercase tracking-wider px-3 mb-2 hidden md:block">
              Navigation
            </p>
            {menuItems.map((item) => {
              const isActive = location.pathname.includes(item.path);
              return (
                <NavLink
                  key={item.path}
                  to={`/${role}/${item.path}`}
                  end={item.path === 'dashboard'}
                  className={({ isActive }) => 
                    `flex items-center justify-between px-3 py-2 md:py-2.5 rounded-lg transition-colors group ${
                      isActive 
                        ? 'bg-blue-50 text-blue-600 border-l-4 border-blue-600' 
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`
                  }
                  onClick={() => isMobile && setSidebarOpen(false)}
                >
                  <div className="flex items-center">
                    <span className={`mr-3 ${isActive ? 'text-blue-600' : 'text-gray-400 group-hover:text-gray-600'}`}>
                      {React.cloneElement(item.icon, { size: 16 })}
                    </span>
                    <span className="font-medium text-sm">{item.label}</span>
                  </div>
                  {item.badge !== null && item.badge > 0 && (
                    <span className="bg-blue-100 text-blue-600 text-xs font-medium px-1.5 md:px-2 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </div>
        </nav>

        {/* User Info & Logout */}
        <div className="p-3 md:p-4 border-t border-gray-100">
          <div className="flex items-center justify-between px-2 py-2 md:py-3">
            <div className="flex items-center space-x-2 md:space-x-3">
              <div className="w-7 h-7 md:w-8 md:h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600 font-medium text-xs md:text-sm">
                  {user?.name ? getInitials(user.name) : 'US'}
                </span>
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-medium text-gray-900">
                  {user?.name || 'User Name'}
                </p>
                <p className="text-xs text-gray-500 capitalize">
                  {role || 'User'}
                </p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="p-1.5 md:p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              title="Logout"
            >
              <FaSignOutAlt size={14} className="md:size-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;