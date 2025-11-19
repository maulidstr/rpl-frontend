import { useQuery } from '@tanstack/react-query';
import { adminService } from '@/api/services/adminService';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Package, BookOpen, TrendingUp } from 'lucide-react';
import LoadingSpinner from '@/components/common/LoadingSpinner';
import { formatRupiah } from '@/lib/format';

const AdminDashboard = () => {
  const { data: dashboard, isLoading } = useQuery({
    queryKey: ['admin-dashboard'],
    queryFn: adminService.getDashboard,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const stats = [
    {
      title: 'Total Siswa',
      value: dashboard?.data?.total_siswa || 0,
      icon: Users,
      color: 'bg-blue-500',
    },
    {
      title: 'Paket Tryout Aktif',
      value: dashboard?.data?.total_paket_tryout || 0,
      icon: Package,
      color: 'bg-green-500',
    },
    {
      title: 'Total Materi',
      value: dashboard?.data?.total_materi || 0,
      icon: BookOpen,
      color: 'bg-purple-500',
    },
    {
      title: 'Pendapatan Bulan Ini',
      value: formatRupiah(dashboard?.data?.pendapatan_bulan_ini || 0),
      icon: TrendingUp,
      color: 'bg-orange-500',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-slate-600 mt-1">
          Selamat datang di panel admin manajemen
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <Card key={idx}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 mb-1">{stat.title}</p>
                  <p className="text-2xl font-bold text-slate-900">
                    {stat.value}
                  </p>
                </div>
                <div
                  className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center`}
                >
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Activities */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Siswa Terbaru</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {dashboard?.data?.siswa_terbaru?.slice(0, 5).map((siswa) => (
                <div
                  key={siswa.id}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-primary font-semibold text-sm">
                        {siswa.name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">{siswa.name}</p>
                      <p className="text-sm text-slate-500">{siswa.email}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tryout Terbaru</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {dashboard?.data?.tryout_terbaru?.slice(0, 5).map((tryout) => (
                <div
                  key={tryout.id}
                  className="flex items-center justify-between"
                >
                  <div>
                    <p className="font-medium text-slate-900">
                      {tryout.nama_paket}
                    </p>
                    <p className="text-sm text-slate-500">
                      {tryout.jumlah_soal} soal • {tryout.durasi_menit} menit
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;