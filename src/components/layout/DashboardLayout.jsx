import { Outlet } from 'react-router-dom';
import Sidebar from '@/components/common/Sidebar';
import Navbar from '@/components/common/Navbar';
import { useUIStore } from '@/store/uiStore';

const DashboardLayout = () => {
  const { sidebarOpen } = useUIStore();

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className={`flex-1 flex flex-col transition-all duration-300 ${
        sidebarOpen ? 'ml-64' : 'ml-0'
      }`}>
        {/* Navbar */}
        <Navbar />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;