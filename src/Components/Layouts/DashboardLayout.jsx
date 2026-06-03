import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../AdminDashboard/Sidebar';
import DashboardNavbar from '../AdminDashboard/DashboardNavbar';

const DashboardLayout = ({ role }) => {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Fixed Sidebar */}
      <Sidebar role={role} />
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Fixed Navbar */}
        <DashboardNavbar role={role} />
        
        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;