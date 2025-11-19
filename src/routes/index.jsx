import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';

// Layouts
import GuestLayout from '@/components/layout/GuestLayout';
import DashboardLayout from '@/components/layout/DashboardLayout';

// Guards
import ProtectedRoute from './ProtectedRoute';
import RoleRoute from './RoleRoute';

// Guest Pages
import LandingPage from '@/features/landing/pages/LandingPage';
import LoginPage from '@/features/auth/pages/LoginPage';
import RegisterPage from '@/features/auth/pages/RegisterPage';

// Admin Pages
import AdminDashboard from '@/features/admin/pages/AdminDashboard';
import PaketTryoutPage from '@/features/admin/pages/PaketTryoutPage';
import MateriPage from '@/features/admin/pages/MateriPage';
import JadwalPage from '@/features/admin/pages/JadwalPage';
import SiswaPage from '@/features/admin/pages/SiswaPage';
import PembimbingPage from '@/features/admin/pages/PembimbingPage';
import FeedbackPage from '@/features/admin/pages/FeedbackPage';

// Pembuat Soal Pages
import PembuatSoalDashboard from '@/features/pembuat-soal/pages/PembuatSoalDashboard';
import PaketSoalPage from '@/features/pembuat-soal/pages/PaketSoalPage';
import SoalPage from '@/features/pembuat-soal/pages/SoalPage';
import PengaduanPage from '@/features/pembuat-soal/pages/PengaduanPage';

// Siswa Pages
import SiswaDashboard from '@/features/siswa/pages/SiswaDashboard';
import SiswaMateriPage from '@/features/siswa/pages/MateriPage';
import TryoutPage from '@/features/siswa/pages/TryoutPage';
import CBTPage from '@/features/siswa/pages/CBTPage';
import ReviewPage from '@/features/siswa/pages/ReviewPage';
import SiswaJadwalPage from '@/features/siswa/pages/JadwalPage';
import ProgressPage from '@/features/siswa/pages/ProgressPage';
import ProfilPage from '@/features/siswa/pages/ProfilPage';

// 404
import NotFoundPage from '@/components/common/NotFoundPage';

const AppRoutes = () => {
  const { isAuthenticated, getRoleName } = useAuthStore();

  // Auto redirect based on role
  const getDashboardPath = () => {
    const role = getRoleName();
    switch (role) {
      case 'admin_manajemen':
        return '/admin/dashboard';
      case 'pembuat_soal':
        return '/pembuat-soal/dashboard';
      case 'siswa':
        return '/siswa/dashboard';
      default:
        return '/';
    }
  };

  return (
    <BrowserRouter>
      <Routes>
        {/* Guest Routes */}
        <Route element={<GuestLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route 
            path="/login" 
            element={
              isAuthenticated ? (
                <Navigate to={getDashboardPath()} replace />
              ) : (
                <LoginPage />
              )
            } 
          />
          <Route 
            path="/register" 
            element={
              isAuthenticated ? (
                <Navigate to={getDashboardPath()} replace />
              ) : (
                <RegisterPage />
              )
            } 
          />
        </Route>

        {/* Admin Manajemen Routes */}
        <Route
          path="/admin/*"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={['admin_manajemen']}>
                <DashboardLayout />
              </RoleRoute>
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="paket-tryout" element={<PaketTryoutPage />} />
          <Route path="materi" element={<MateriPage />} />
          <Route path="jadwal" element={<JadwalPage />} />
          <Route path="siswa" element={<SiswaPage />} />
          <Route path="pembimbing" element={<PembimbingPage />} />
          <Route path="feedback" element={<FeedbackPage />} />
        </Route>

        {/* Pembuat Soal Routes */}
        <Route
          path="/pembuat-soal/*"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={['pembuat_soal']}>
                <DashboardLayout />
              </RoleRoute>
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<PembuatSoalDashboard />} />
          <Route path="paket-soal" element={<PaketSoalPage />} />
          <Route path="paket-soal/:id/soal" element={<SoalPage />} />
          <Route path="pengaduan" element={<PengaduanPage />} />
        </Route>

        {/* Siswa Routes */}
        <Route
          path="/siswa/*"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={['siswa']}>
                <DashboardLayout />
              </RoleRoute>
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<SiswaDashboard />} />
          <Route path="materi" element={<SiswaMateriPage />} />
          <Route path="tryout" element={<TryoutPage />} />
          <Route path="tryout/:sessionId" element={<CBTPage />} />
          <Route path="tryout/:sessionId/review" element={<ReviewPage />} />
          <Route path="jadwal" element={<SiswaJadwalPage />} />
          <Route path="progress" element={<ProgressPage />} />
          <Route path="profil" element={<ProfilPage />} />
        </Route>

        {/* 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;