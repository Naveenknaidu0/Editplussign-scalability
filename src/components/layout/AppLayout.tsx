import React from 'react';
import { Outlet } from 'react-router-dom';
import Topbar from './Topbar';
import Sidebar from './Sidebar';

export default function AppLayout() {
  return (
    <div className="flex flex-col h-screen overflow-hidden bg-page-bg">
      <Topbar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
          <div className="max-w-full mx-auto w-full space-y-4">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
