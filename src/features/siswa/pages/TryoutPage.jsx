import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { siswaService } from '@/api/services/siswaService';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import LoadingSpinner from '@/components/common/LoadingSpinner';
import { Clock, FileText, PlayCircle, Eye } from 'lucide-react';
import { formatDate } from '@/lib/format';

const TryoutPage = () => {
  const navigate = useNavigate();

  const { data: tryoutData, isLoading } = useQuery({
    queryKey: ['siswa-tryout'],
    queryFn: siswaService.getTryout,
  });

  const { data: riwayatData } = useQuery({
    queryKey: ['riwayat-tryout'],
    queryFn: siswaService.getRiwayatTryout,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Tryout</h1>
        <p className="text-slate-600 mt-1">
          Latihan soal tryout untuk persiapan ujian
        </p>
      </div>

      {/* Available Tryout */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Tryout Tersedia</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tryoutData?.data?.map((tryout) => (
            <Card key={tryout.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg">{tryout.nama_paket}</CardTitle>
                  <Badge
                    variant={tryout.status === 'active' ? 'success' : 'secondary'}
                  >
                    {tryout.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-600 mb-4 line-clamp-2">
                  {tryout.deskripsi}
                </p>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <FileText className="w-4 h-4" />
                    <span>{tryout.jumlah_soal} soal</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Clock className="w-4 h-4" />
                    <span>{tryout.durasi_menit} menit</span>
                  </div>
                </div>
                <Button
                  className="w-full"
                  onClick={() => {
                    navigate(`/siswa/tryout/${tryout.id}/mulai`);
                  }}
                >
                  <PlayCircle className="w-4 h-4 mr-2" />
                  Mulai Tryout
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Riwayat Tryout */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Riwayat Tryout</h2>
        <div className="space-y-4">
          {riwayatData?.data?.map((hasil) => (
            <Card key={hasil.id}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-slate-900 mb-1">
                      {hasil.paket_tryout?.nama_paket}
                    </h3>
                    <p className="text-sm text-slate-600">
                      {formatDate(hasil.waktu_mulai)} • Ranking: #{hasil.ranking}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-sm text-slate-600">Nilai</p>
                      <p className="text-2xl font-bold text-primary">
                        {hasil.nilai_akhir}
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      onClick={() =>
                        navigate(`/siswa/tryout/${hasil.session_id}/review`)
                      }
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      Review
                    </Button>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-4">
                  <div className="text-center p-3 bg-green-50 rounded">
                    <p className="text-sm text-slate-600">Benar</p>
                    <p className="text-lg font-semibold text-green-600">
                      {hasil.jumlah_benar}
                    </p>
                  </div>
                  <div className="text-center p-3 bg-red-50 rounded">
                    <p className="text-sm text-slate-600">Salah</p>
                    <p className="text-lg font-semibold text-red-600">
                      {hasil.jumlah_salah}
                    </p>
                  </div>
                  <div className="text-center p-3 bg-slate-50 rounded">
                    <p className="text-sm text-slate-600">Kosong</p>
                    <p className="text-lg font-semibold text-slate-600">
                      {hasil.jumlah_kosong}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TryoutPage;