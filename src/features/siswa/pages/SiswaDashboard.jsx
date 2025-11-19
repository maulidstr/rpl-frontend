import { useQuery } from '@tanstack/react-query';
import { siswaService } from '@/api/services/siswaService';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { BookOpen, FileText, Calendar, TrendingUp } from 'lucide-react';
import LoadingSpinner from '@/components/common/LoadingSpinner';
import { formatDate } from '@/lib/format';

const SiswaDashboard = () => {
  const { data: dashboard, isLoading } = useQuery({
    queryKey: ['siswa-dashboard'],
    queryFn: siswaService.getDashboard,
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
      title: 'Materi Tersedia',
      value: dashboard?.data?.total_materi || 0,
      icon: BookOpen,
      color: 'bg-blue-500',
    },
    {
      title: 'Tryout Tersedia',
      value: dashboard?.data?.total_tryout || 0,
      icon: FileText,
      color: 'bg-green-500',
    },
    {
      title: 'Jadwal Kelas',
      value: dashboard?.data?.total_jadwal || 0,
      icon: Calendar,
      color: 'bg-purple-500',
    },
    {
      title: 'Progress Belajar',
      value: `${dashboard?.data?.progress_percentage || 0}%`,
      icon: TrendingUp,
      color: 'bg-orange-500',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-slate-600 mt-1">
          Selamat datang kembali! Mari lanjutkan belajar hari ini.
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

      <div className="grid md:grid-cols-2 gap-6">
        {/* Progress Materi */}
        <Card>
          <CardHeader>
            <CardTitle>Progress Materi</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {dashboard?.data?.materi_progress?.slice(0, 5).map((materi) => (
                <div key={materi.id}>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium">{materi.judul}</span>
                    <span className="text-sm text-slate-500">
                      {materi.progress_percentage}%
                    </span>
                  </div>
                  <Progress value={materi.progress_percentage} />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Jadwal Terdekat */}
        <Card>
          <CardHeader>
            <CardTitle>Jadwal Terdekat</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {dashboard?.data?.jadwal_terdekat?.slice(0, 5).map((jadwal) => (
                <div
                  key={jadwal.id}
                  className="flex items-start gap-3 p-3 rounded-lg bg-slate-50"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-slate-900">{jadwal.nama_kelas}</p>
                    <p className="text-sm text-slate-600">
                      {formatDate(jadwal.tanggal)} • {jadwal.waktu_mulai}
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

export default SiswaDashboard;