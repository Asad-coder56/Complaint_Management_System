import React from 'react';
import { Outlet } from 'react-router-dom';
import AdminSidebar from '../AdminDashboard/AdminSidebar';
import AdminNavbar from '../AdminDashboard/AdminNavbar';

const AdminLayout = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 flex">
      {/* Fixed Sidebar */}
      <AdminSidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Fixed Navbar */}
        <AdminNavbar />

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;