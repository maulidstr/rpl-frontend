import { useQuery } from '@tanstack/react-query';
import { pembuatSoalService } from '@/api/services/pembuatSoalService';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Package, FileText, AlertCircle, CheckCircle } from 'lucide-react';
import LoadingSpinner from '@/components/common/LoadingSpinner';

const PembuatSoalDashboard = () => {
  const { data: paketSoal } = useQuery({
    queryKey: ['paket-soal-stats'],
    queryFn: pembuatSoalService.getPaketSoal,
  });

  const { data: pengaduan } = useQuery({
    queryKey: ['pengaduan-stats'],
    queryFn: pembuatSoalService.getStatistikPengaduan,
  });

  const stats = [
    {
      title: 'Total Paket Soal',
      value: paketSoal?.data?.length || 0,
      icon: Package,
      color: 'bg-blue-500',
    },
    {
      title: 'Soal Dibuat',
      value: paketSoal?.data?.reduce((sum, p) => sum + (p.jumlah_soal || 0), 0) || 0,
      icon: FileText,
      color: 'bg-green-500',
    },
    {
      title: 'Pengaduan Pending',
      value: pengaduan?.data?.pending || 0,
      icon: AlertCircle,
      color: 'bg-orange-500',
    },
    {
      title: 'Pengaduan Selesai',
      value: pengaduan?.data?.resolved || 0,
      icon: CheckCircle,
      color: 'bg-purple-500',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-slate-600 mt-1">Selamat datang di panel pembuat soal</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <Card key={idx}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 mb-1">{stat.title}</p>
                  <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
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

      {/* Recent Paket Soal */}
      <Card>
        <CardHeader>
          <CardTitle>Paket Soal Terbaru</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {paketSoal?.data?.slice(0, 5).map((paket) => (
              <div key={paket.id} className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-slate-900">{paket.nama_paket_soal}</p>
                  <p className="text-sm text-slate-500">
                    {paket.mata_pelajaran} • {paket.jumlah_soal} soal
                  </p>
                </div>
                <div className="text-right">
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${
                      paket.status === 'published'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}
                  >
                    {paket.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PembuatSoalDashboard;