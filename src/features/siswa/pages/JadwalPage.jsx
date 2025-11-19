// src/features/siswa/pages/JadwalPage.jsx
import { useQuery } from '@tanstack/react-query';
import { siswaService } from '@/api/services/siswaService';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import LoadingSpinner from '@/components/common/LoadingSpinner';
import { Calendar, Clock, Video, MapPin, ExternalLink } from 'lucide-react';
import { formatDate } from '@/lib/format';

const JadwalPage = () => {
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

  const jadwalKelas = dashboard?.data?.jadwal_terdekat || [];
  const jadwalTryout = dashboard?.data?.jadwal_tryout || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Jadwal Bimbel</h1>
        <p className="text-slate-600 mt-1">
          Lihat jadwal kelas dan tryout Anda
        </p>
      </div>

      <Tabs defaultValue="kelas">
        <TabsList>
          <TabsTrigger value="kelas">Jadwal Kelas</TabsTrigger>
          <TabsTrigger value="tryout">Jadwal Tryout</TabsTrigger>
        </TabsList>

        {/* Jadwal Kelas */}
        <TabsContent value="kelas" className="mt-6">
          <div className="space-y-4">
            {jadwalKelas.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <Calendar className="w-16 h-16 mx-auto mb-4 text-slate-300" />
                  <p className="text-slate-600">Belum ada jadwal kelas</p>
                </CardContent>
              </Card>
            ) : (
              jadwalKelas.map((jadwal) => (
                <Card key={jadwal.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-xl mb-2">
                          {jadwal.nama_kelas}
                        </CardTitle>
                        <div className="flex flex-wrap gap-2">
                          <Badge
                            variant={
                              jadwal.status === 'completed'
                                ? 'success'
                                : jadwal.status === 'ongoing'
                                ? 'default'
                                : 'secondary'
                            }
                          >
                            {jadwal.status === 'completed'
                              ? 'Selesai'
                              : jadwal.status === 'ongoing'
                              ? 'Sedang Berlangsung'
                              : 'Terjadwal'}
                          </Badge>
                          {jadwal.tipe === 'online' && (
                            <Badge variant="outline">
                              <Video className="w-3 h-3 mr-1" />
                              Online
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-3 gap-4 mb-4">
                      <div className="flex items-center gap-2 text-slate-600">
                        <Calendar className="w-4 h-4" />
                        <span>{formatDate(jadwal.tanggal)}</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-600">
                        <Clock className="w-4 h-4" />
                        <span>
                          {jadwal.waktu_mulai} - {jadwal.waktu_selesai}
                        </span>
                      </div>
                      {jadwal.tipe === 'offline' && jadwal.lokasi && (
                        <div className="flex items-center gap-2 text-slate-600">
                          <MapPin className="w-4 h-4" />
                          <span>{jadwal.lokasi}</span>
                        </div>
                      )}
                    </div>

                    {jadwal.keterangan && (
                      <p className="text-sm text-slate-600 mb-4">
                        {jadwal.keterangan}
                      </p>
                    )}

                    {jadwal.link_meeting && jadwal.status !== 'completed' && (
                      <Button
                        className="w-full md:w-auto"
                        onClick={() => window.open(jadwal.link_meeting, '_blank')}
                      >
                        <Video className="w-4 h-4 mr-2" />
                        Join Meeting
                        <ExternalLink className="w-4 h-4 ml-2" />
                      </Button>
                    )}
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </TabsContent>

        {/* Jadwal Tryout */}
        <TabsContent value="tryout" className="mt-6">
          <div className="space-y-4">
            {jadwalTryout.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <Calendar className="w-16 h-16 mx-auto mb-4 text-slate-300" />
                  <p className="text-slate-600">Belum ada jadwal tryout</p>
                </CardContent>
              </Card>
            ) : (
              jadwalTryout.map((jadwal) => (
                <Card key={jadwal.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-xl mb-2">
                          {jadwal.nama_jadwal}
                        </CardTitle>
                        <Badge
                          variant={
                            jadwal.status === 'completed'
                              ? 'success'
                              : jadwal.status === 'ongoing'
                              ? 'default'
                              : 'secondary'
                          }
                        >
                          {jadwal.status === 'completed'
                            ? 'Selesai'
                            : jadwal.status === 'ongoing'
                            ? 'Sedang Berlangsung'
                            : 'Terjadwal'}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4 mb-4">
                      <div className="flex items-center gap-2 text-slate-600">
                        <Calendar className="w-4 h-4" />
                        <span>
                          {formatDate(jadwal.tanggal_mulai)} -{' '}
                          {formatDate(jadwal.tanggal_selesai)}
                        </span>
                      </div>
                    </div>
                    {jadwal.keterangan && (
                      <p className="text-sm text-slate-600">
                        {jadwal.keterangan}
                      </p>
                    )}
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default JadwalPage;