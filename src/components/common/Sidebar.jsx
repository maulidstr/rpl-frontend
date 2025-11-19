import { Link, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { useUIStore } from '@/store/uiStore';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  FileText,
  BookOpen,
  Calendar,
  Users,
  UserCheck,
  MessageSquare,
  Package,
  ClipboardList,
  AlertCircle,
  GraduationCap,
  Video,
  BarChart3,
  User,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();
  const { user, getRoleName } = useAuthStore();
  const { sidebarOpen, toggleSidebar } = useUIStore();

  const role = getRoleName();

  // Menu items based on role
  const menuItems = {
    admin_manajemen: [
      { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
      { name: 'Paket Tryout', path: '/admin/paket-tryout', icon: Package },
      { name: 'Materi', path: '/admin/materi', icon: BookOpen },
      { name: 'Jadwal', path: '/admin/jadwal', icon: Calendar },
      { name: 'Siswa', path: '/admin/siswa', icon: Users },
      { name: 'Pembimbing', path: '/admin/pembimbing', icon: UserCheck },
      { name: 'Feedback', path: '/admin/feedback', icon: MessageSquare },
    ],
    pembuat_soal: [
      { name: 'Dashboard', path: '/pembuat-soal/dashboard', icon: LayoutDashboard },
      { name: 'Paket Soal', path: '/pembuat-soal/paket-soal', icon: ClipboardList },
      { name: 'Pengaduan Soal', path: '/pembuat-soal/pengaduan', icon: AlertCircle },
    ],
    siswa: [
      { name: 'Dashboard', path: '/siswa/dashboard', icon: LayoutDashboard },
      { name: 'Materi', path: '/siswa/materi', icon: BookOpen },
      { name: 'Tryout', path: '/siswa/tryout', icon: FileText },
      { name: 'Jadwal', path: '/siswa/jadwal', icon: Calendar },
      { name: 'Progress', path: '/siswa/progress', icon: BarChart3 },
      { name: 'Profil', path: '/siswa/profil', icon: User },
    ],
  };

  const currentMenu = menuItems[role] || [];

  return (
    <>
      {/* Sidebar */}
      <aside
        className={cn(
          'fixed left-0 top-0 z-40 h-screen bg-white border-r border-slate-200 transition-all duration-300',
          sidebarOpen ? 'w-64' : 'w-0 -ml-64'
        )}
      >
        {/* Logo */}
        <div className="flex items-center justify-between h-16 px-6 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-8 h-8 text-primary" />
            {sidebarOpen && (
              <span className="font-bold text-lg text-slate-800">Bimbel</span>
            )}
          </div>
        </div>

        {/* User Info */}
        {sidebarOpen && (
          <div className="px-6 py-4 border-b border-slate-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-primary font-semibold text-sm">
                  {user?.name?.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-800 truncate">
                  {user?.name}
                </p>
                <p className="text-xs text-slate-500 truncate">
                  {user?.role?.display_name}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="p-4 space-y-1">
          {currentMenu.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  'flex items-center gap-3 px-4 py-3 rounded-lg transition-colors',
                  isActive
                    ? 'bg-primary text-white'
                    : 'text-slate-600 hover:bg-slate-100'
                )}
              >
                <Icon className="w-5 h-5" />
                {sidebarOpen && (
                  <span className="font-medium">{item.name}</span>
                )}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Toggle Button */}
      <button
        onClick={toggleSidebar}
        className={cn(
          'fixed top-20 z-50 bg-white border border-slate-200 rounded-r-lg p-2 shadow-sm hover:bg-slate-50 transition-all duration-300',
          sidebarOpen ? 'left-64' : 'left-0'
        )}
      >
        {sidebarOpen ? (
          <ChevronLeft className="w-4 h-4 text-slate-600" />
        ) : (
          <ChevronRight className="w-4 h-4 text-slate-600" />
        )}
      </button>
    </>
  );
};

export default Sidebar;