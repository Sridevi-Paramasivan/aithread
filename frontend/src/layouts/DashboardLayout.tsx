import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

export const DashboardLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0B0F19] text-gray-900 dark:text-gray-100 transition-colors duration-300">
      {/* Top Navigation */}
      <Navbar />

      <div className="flex">
        {/* Left Navigation (Sidebar) */}
        <Sidebar />

        {/* Main Content Area */}
        <main className="min-h-[calc(100vh-4rem)] w-full md:pl-64 transition-all duration-300">
          <div className="container mx-auto p-6 md:p-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
