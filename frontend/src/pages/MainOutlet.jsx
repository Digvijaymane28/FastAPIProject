import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';

const MainOutlet = () => {
  return (
    <div className='flex h-screen'>
      {/* Sidebar */}
      <div className='h-screen'>
        <Sidebar />
      </div>

      {/* Page Content */}
      <div className="flex-1 p-8 overflow-auto">
        <Outlet />
      </div>
    </div>
  );
};

export default MainOutlet;