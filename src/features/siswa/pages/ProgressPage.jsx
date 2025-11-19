// src/features/siswa/pages/ProgressPage.jsx
import { useQuery } from '@tanstack/react-query';
import { siswaService } from '@/api/services/siswaService';
import { adminService } from '@/api/services/adminService';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import LoadingSpinner from '@/components/common/LoadingSpinner';
import {
  TrendingUp,
  Award,
  BookOpen,
  FileText,
  MessageSquare,
  Target,
} from 'lucide-react';
import { formatDate } from '@/lib/format';

const ProgressPage = () => {
  const { data: dashboard, isLoading: isDashboardLoading } = useQuery({
    queryKey: ['siswa-dashboard'],
    queryFn: siswaService.getDashboard,
  });

  const { data: materiData } = useQuery({
    queryKey: ['siswa-materi-statistik'],
    queryFn: siswaService.getMateriStatistik,
  });

  const { data: riwayatData } = useQuery({
    queryKey: ['riwayat-tryout'],
    queryFn: siswaService.getRiwayatTryout,
  });

  if (isDashboardLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const stats = [
    {
      title: 'Total Tryout',
      value: riwayatData?.data?.length || 0,
      icon: FileText,
      color: 'bg-blue-500',
    },
    {
      title: 'Rata-rata Nilai',
      value:
        riwayatData?.data?.length > 0
          ? Math.round(
              riwayatData.data.reduce((sum, t) => sum + t.nilai_akhir, 0) /
                riwayatData.data.length
            )
          : 0,
      icon: Award,
      color: 'bg-green-500',
    },
    {
      title: 'Materi Selesai',
      value: materiData?.data?.completed || 0,
      icon: BookOpen,
      color: 'bg-purple-500',
    },
    {
      title: 'Progress Total',
      value: `${dashboard?.data?.progress_percentage || 0}%`,
      icon: TrendingUp,
      color: 'bg-orange-500',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Progress Belajar</h1>
        <p className="text-slate-600 mt-1">
          Pantau perkembangan dan pencapaian belajar Anda
        </p>
      </div>

      {/* Stats */}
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
              {(!dashboard?.data?.materi_progress ||
                dashboard.data.materi_progress.length === 0) && (
                <p className="text-sm text-slate-500 text-center py-4">
                  Belum ada progress materi
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Riwayat Tryout Terbaru */}
        <Card>
          <CardHeader>
            <CardTitle>Riwayat Tryout Terbaru</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {riwayatData?.data?.slice(0, 5).map((hasil) => (
                <div
                  key={hasil.id}
                  className="flex items-center justify-between p-3 bg-slate-50 rounded-lg"
                >
                  <div className="flex-1">
                    <p className="font-medium text-slate-900 text-sm">
                      {hasil.paket_tryout?.nama_paket}
                    </p>
                    <p className="text-xs text-slate-500">
                      {formatDate(hasil.waktu_mulai)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-primary">
                      {hasil.nilai_akhir}
                    </p>
                    <p className="text-xs text-slate-500">Rank #{hasil.ranking}</p>
                  </div>
                </div>
              ))}
              {(!riwayatData?.data || riwayatData.data.length === 0) && (
                <p className="text-sm text-slate-500 text-center py-4">
                  Belum ada riwayat tryout
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Feedback dari Admin */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5" />
            Feedback & Evaluasi
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {dashboard?.data?.feedback?.map((fb) => (
              <div key={fb.id} className="border-l-4 border-primary pl-4 py-2">
                <div className="flex items-center gap-2 mb-1">
                  <Badge variant="outline">{fb.kategori}</Badge>
                  <span className="text-xs text-slate-500">
                    {formatDate(fb.created_at)}
                  </span>
                </div>
                <p className="text-sm text-slate-700">{fb.feedback}</p>
                {fb.saran && (
                  <p className="text-sm text-slate-600 mt-1 italic">
                    Saran: {fb.saran}
                  </p>
                )}
              </div>
            ))}
            {(!dashboard?.data?.feedback || dashboard.data.feedback.length === 0) && (
              <p className="text-sm text-slate-500 text-center py-4">
                Belum ada feedback
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProgressPage;