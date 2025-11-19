// src/features/pembuat-soal/pages/PengaduanPage.jsx
import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { pembuatSoalService } from '@/api/services/pembuatSoalService';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import DataTable from '@/components/common/DataTable';
import { toast } from '@/hooks/use-toast';
import { Eye, MessageCircle, CheckCircle, AlertCircle } from 'lucide-react';
import { formatDate } from '@/lib/format';

const PengaduanPage = () => {
  const queryClient = useQueryClient();
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [selectedPengaduan, setSelectedPengaduan] = useState(null);
  const [tanggapan, setTanggapan] = useState('');

  const { data, isLoading } = useQuery({
    queryKey: ['pengaduan-soal'],
    queryFn: () => pembuatSoalService.getPengaduan(),
  });

  const { data: statistik } = useQuery({
    queryKey: ['pengaduan-statistik'],
    queryFn: pembuatSoalService.getStatistikPengaduan,
  });

  const tanggapiMutation = useMutation({
    mutationFn: ({ id, data }) =>
      pembuatSoalService.tanggapiPengaduan(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries(['pengaduan-soal']);
      queryClient.invalidateQueries(['pengaduan-statistik']);
      toast({ title: 'Pengaduan berhasil ditanggapi' });
      setIsDetailOpen(false);
      setTanggapan('');
    },
    onError: (error) => {
      toast({
        title: 'Gagal menanggapi pengaduan',
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  const handleViewDetail = (pengaduan) => {
    setSelectedPengaduan(pengaduan);
    setTanggapan(pengaduan.tanggapan || '');
    setIsDetailOpen(true);
  };

  const handleTanggapi = () => {
    if (!tanggapan.trim()) {
      toast({
        title: 'Tanggapan kosong',
        description: 'Silakan isi tanggapan terlebih dahulu',
        variant: 'destructive',
      });
      return;
    }

    tanggapiMutation.mutate({
      id: selectedPengaduan.id,
      data: { tanggapan },
    });
  };

  const columns = [
    {
      accessorKey: 'siswa.name',
      header: 'Nama Siswa',
      cell: ({ row }) => row.original.siswa?.name || '-',
    },
    {
      accessorKey: 'soal.nomor_soal',
      header: 'Nomor Soal',
      cell: ({ row }) => `Soal #${row.original.soal?.nomor_soal || '-'}`,
    },
    {
      accessorKey: 'kategori',
      header: 'Kategori',
      cell: ({ row }) => (
        <Badge variant="outline" className="capitalize">
          {row.original.kategori}
        </Badge>
      ),
    },
    {
      accessorKey: 'keterangan',
      header: 'Keterangan',
      cell: ({ row }) => (
        <p className="max-w-md truncate">{row.original.keterangan}</p>
      ),
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => (
        <Badge
          variant={
            row.original.status === 'resolved'
              ? 'success'
              : row.original.status === 'in_progress'
              ? 'default'
              : 'secondary'
          }
        >
          {row.original.status === 'resolved'
            ? 'Selesai'
            : row.original.status === 'in_progress'
            ? 'Proses'
            : 'Pending'}
        </Badge>
      ),
    },
    {
      accessorKey: 'created_at',
      header: 'Tanggal',
      cell: ({ row }) => formatDate(row.original.created_at),
    },
    {
      id: 'actions',
      header: 'Aksi',
      cell: ({ row }) => (
        <Button
          size="sm"
          variant="ghost"
          onClick={() => handleViewDetail(row.original)}
        >
          <Eye className="w-4 h-4" />
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Pengaduan Soal</h1>
        <p className="text-slate-600 mt-1">
          Kelola pengaduan dan laporan dari siswa
        </p>
      </div>

      {/* Statistik */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">
                  {statistik?.data?.pending || 0}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600">Proses</p>
                <p className="text-2xl font-bold text-blue-600">
                  {statistik?.data?.in_progress || 0}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600">Selesai</p>
                <p className="text-2xl font-bold text-green-600">
                  {statistik?.data?.resolved || 0}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Table */}
      <DataTable
        columns={columns}
        data={data?.data || []}
        searchPlaceholder="Cari pengaduan..."
      />

      {/* Detail Dialog */}
      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Detail Pengaduan</DialogTitle>
          </DialogHeader>
          {selectedPengaduan && (
            <div className="space-y-6">
              {/* Info Siswa & Soal */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Nama Siswa</p>
                  <p className="font-medium">{selectedPengaduan.siswa?.name}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-600 mb-1">Nomor Soal</p>
                  <p className="font-medium">
                    Soal #{selectedPengaduan.soal?.nomor_soal}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-slate-600 mb-1">Kategori</p>
                  <Badge variant="outline" className="capitalize">
                    {selectedPengaduan.kategori}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm text-slate-600 mb-1">Status</p>
                  <Badge
                    variant={
                      selectedPengaduan.status === 'resolved'
                        ? 'success'
                        : 'secondary'
                    }
                  >
                    {selectedPengaduan.status === 'resolved'
                      ? 'Selesai'
                      : selectedPengaduan.status === 'in_progress'
                      ? 'Proses'
                      : 'Pending'}
                  </Badge>
                </div>
              </div>

              {/* Keterangan Pengaduan */}
              <div>
                <p className="text-sm text-slate-600 mb-2">Keterangan Pengaduan</p>
                <Alert>
                  <AlertDescription>{selectedPengaduan.keterangan}</AlertDescription>
                </Alert>
              </div>

              {/* Gambar Bukti */}
              {selectedPengaduan.gambar_bukti && (
                <div>
                  <p className="text-sm text-slate-600 mb-2">Bukti Gambar</p>
                  <img
                    src={selectedPengaduan.gambar_bukti}
                    alt="Bukti"
                    className="max-w-full h-auto rounded-lg border"
                  />
                </div>
              )}

              {/* Soal yang Diadukan */}
              <div>
                <p className="text-sm text-slate-600 mb-2">Soal yang Diadukan</p>
                <Card>
                  <CardContent className="p-4">
                    <p className="text-slate-900 mb-4">
                      {selectedPengaduan.soal?.pertanyaan}
                    </p>
                    <div className="space-y-2">
                      {selectedPengaduan.soal?.opsi_jawaban?.map((opsi) => (
                        <div
                          key={opsi.id}
                          className={`p-2 rounded ${
                            opsi.is_correct ? 'bg-green-50 border border-green-200' : 'bg-slate-50'
                          }`}
                        >
                          <span className="font-semibold mr-2">{opsi.opsi}.</span>
                          {opsi.teks_opsi}
                          {opsi.is_correct && (
                            <span className="ml-2 text-xs text-green-600 font-semibold">
                              (Jawaban Benar)
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Form Tanggapan */}
              <div className="space-y-2">
                <Label htmlFor="tanggapan">Tanggapan Anda</Label>
                <Textarea
                  id="tanggapan"
                  value={tanggapan}
                  onChange={(e) => setTanggapan(e.target.value)}
                  rows={4}
                  placeholder="Berikan tanggapan untuk pengaduan ini..."
                  disabled={selectedPengaduan.status === 'resolved'}
                />
              </div>

              {/* Actions */}
              {selectedPengaduan.status !== 'resolved' && (
                <div className="flex justify-end gap-2">
                  <Button
                    variant="outline"
                    onClick={() => setIsDetailOpen(false)}
                  >
                    Batal
                  </Button>
                  <Button
                    onClick={handleTanggapi}
                    disabled={tanggapiMutation.isPending}
                  >
                    {tanggapiMutation.isPending ? 'Mengirim...' : 'Kirim Tanggapan'}
                  </Button>
                </div>
              )}

              {selectedPengaduan.status === 'resolved' && (
                <Alert className="bg-green-50 border-green-200">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <AlertDescription className="text-green-800">
                    Pengaduan ini sudah diselesaikan.
                  </AlertDescription>
                </Alert>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default PengaduanPage;