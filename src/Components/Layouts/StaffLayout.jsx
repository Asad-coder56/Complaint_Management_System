import React from 'react';
import { Outlet } from 'react-router-dom';
import StaffSidebar from '../StaffDashboard/StaffSidebar';
import StaffNavbar from '../StaffDashboard/StaffNavbar';

const StaffLayout = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 flex">
      {/* Fixed Sidebar */}
      <StaffSidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Fixed Navbar */}
        <StaffNavbar />

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default StaffLayout;
