import React from 'react';
import { Outlet } from 'react-router-dom';
import CitizenSidebar from '../CitizenDashboard/CitizenSidebar';
import CitizenNavbar from '../CitizenDashboard/CitizenNavbar';

const CitizenLayout = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 flex">
      {/* Fixed Sidebar */}
      <CitizenSidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Fixed Navbar */}
        <CitizenNavbar />

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default CitizenLayout;
