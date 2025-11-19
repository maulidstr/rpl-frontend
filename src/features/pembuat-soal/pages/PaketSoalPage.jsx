import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { pembuatSoalService } from '@/api/services/pembuatSoalService';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import DataTable from '@/components/common/DataTable';
import ConfirmDialog from '@/components/common/ConfirmDialog';
import { toast } from '@/hooks/use-toast';
import { Plus, Edit, Trash2, Eye, CheckCircle, Archive } from 'lucide-react';

const PaketSoalPage = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [publishId, setPublishId] = useState(null);
  const [formData, setFormData] = useState({
    paket_tryout_id: '',
    nama_paket_soal: '',
    deskripsi: '',
    mata_pelajaran: '',
    durasi_menit: '',
    tingkat_kesulitan: 'sedang',
  });

  // Fetch paket soal
  const { data, isLoading } = useQuery({
    queryKey: ['paket-soal'],
    queryFn: pembuatSoalService.getPaketSoal,
  });

  // Create mutation
  const createMutation = useMutation({
    mutationFn: pembuatSoalService.createPaketSoal,
    onSuccess: () => {
      queryClient.invalidateQueries(['paket-soal']);
      toast({ title: 'Paket soal berhasil dibuat' });
      setIsDialogOpen(false);
      resetForm();
    },
    onError: (error) => {
      toast({
        title: 'Gagal membuat paket soal',
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  // Update mutation
  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => pembuatSoalService.updatePaketSoal(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries(['paket-soal']);
      toast({ title: 'Paket soal berhasil diupdate' });
      setIsDialogOpen(false);
      resetForm();
    },
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: pembuatSoalService.deletePaketSoal,
    onSuccess: () => {
      queryClient.invalidateQueries(['paket-soal']);
      toast({ title: 'Paket soal berhasil dihapus' });
      setDeleteId(null);
    },
  });

  // Publish mutation
  const publishMutation = useMutation({
    mutationFn: pembuatSoalService.publishPaketSoal,
    onSuccess: () => {
      queryClient.invalidateQueries(['paket-soal']);
      toast({ title: 'Paket soal berhasil dipublish' });
      setPublishId(null);
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      updateMutation.mutate({ id: editingId, data: formData });
    } else {
      createMutation.mutate(formData);
    }
  };

  const handleEdit = (paket) => {
    setEditingId(paket.id);
    setFormData({
      paket_tryout_id: paket.paket_tryout_id,
      nama_paket_soal: paket.nama_paket_soal,
      deskripsi: paket.deskripsi,
      mata_pelajaran: paket.mata_pelajaran,
      durasi_menit: paket.durasi_menit,
      tingkat_kesulitan: paket.tingkat_kesulitan,
    });
    setIsDialogOpen(true);
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({
      paket_tryout_id: '',
      nama_paket_soal: '',
      deskripsi: '',
      mata_pelajaran: '',
      durasi_menit: '',
      tingkat_kesulitan: 'sedang',
    });
  };

  const columns = [
    {
      accessorKey: 'nama_paket_soal',
      header: 'Nama Paket',
    },
    {
      accessorKey: 'mata_pelajaran',
      header: 'Mata Pelajaran',
    },
    {
      accessorKey: 'durasi_menit',
      header: 'Durasi',
      cell: ({ row }) => `${row.original.durasi_menit} menit`,
    },
    {
      accessorKey: 'tingkat_kesulitan',
      header: 'Tingkat',
      cell: ({ row }) => (
        <Badge variant="outline">{row.original.tingkat_kesulitan}</Badge>
      ),
    },
    {
      accessorKey: 'jumlah_soal',
      header: 'Jumlah Soal',
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => (
        <Badge
          variant={
            row.original.status === 'published' ? 'success' : 'secondary'
          }
        >
          {row.original.status}
        </Badge>
      ),
    },
    {
      id: 'actions',
      header: 'Aksi',
      cell: ({ row }) => (
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="ghost"
            onClick={() => navigate(`/pembuat-soal/paket-soal/${row.original.id}/soal`)}
          >
            <Eye className="w-4 h-4" />
          </Button>
          {row.original.status === 'draft' && (
            <>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => handleEdit(row.original)}
              >
                <Edit className="w-4 h-4" />
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setPublishId(row.original.id)}
                className="text-green-600"
              >
                <CheckCircle className="w-4 h-4" />
              </Button>
            </>
          )}
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setDeleteId(row.original.id)}
            className="text-red-600"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Paket Soal</h1>
          <p className="text-slate-600 mt-1">Kelola paket soal tryout</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={resetForm}>
              <Plus className="w-4 h-4 mr-2" />
              Tambah Paket Soal
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {editingId ? 'Edit Paket Soal' : 'Tambah Paket Soal'}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="nama_paket_soal">Nama Paket Soal</Label>
                <Input
                  id="nama_paket_soal"
                  value={formData.nama_paket_soal}
                  onChange={(e) =>
                    setFormData({ ...formData, nama_paket_soal: e.target.value })
                  }
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="deskripsi">Deskripsi</Label>
                <Textarea
                  id="deskripsi"
                  value={formData.deskripsi}
                  onChange={(e) =>
                    setFormData({ ...formData, deskripsi: e.target.value })
                  }
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="mata_pelajaran">Mata Pelajaran</Label>
                  <Input
                    id="mata_pelajaran"
                    value={formData.mata_pelajaran}
                    onChange={(e) =>
                      setFormData({ ...formData, mata_pelajaran: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="durasi_menit">Durasi (menit)</Label>
                  <Input
                    id="durasi_menit"
                    type="number"
                    value={formData.durasi_menit}
                    onChange={(e) =>
                      setFormData({ ...formData, durasi_menit: e.target.value })
                    }
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="tingkat_kesulitan">Tingkat Kesulitan</Label>
                <Select
                  value={formData.tingkat_kesulitan}
                  onValueChange={(value) =>
                    setFormData({ ...formData, tingkat_kesulitan: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="mudah">Mudah</SelectItem>
                    <SelectItem value="sedang">Sedang</SelectItem>
                    <SelectItem value="sulit">Sulit</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsDialogOpen(false)}
                >
                  Batal
                </Button>
                <Button
                  type="submit"
                  disabled={createMutation.isPending || updateMutation.isPending}
                >
                  {createMutation.isPending || updateMutation.isPending
                    ? 'Menyimpan...'
                    : 'Simpan'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Table */}
      <DataTable
        columns={columns}
        data={data?.data || []}
        searchPlaceholder="Cari paket soal..."
      />

      {/* Delete Confirmation */}
      <ConfirmDialog
        open={!!deleteId}
        onOpenChange={() => setDeleteId(null)}
        title="Hapus Paket Soal"
        description="Apakah Anda yakin ingin menghapus paket soal ini?"
        confirmText="Hapus"
        variant="destructive"
        onConfirm={() => deleteMutation.mutate(deleteId)}
      />

      {/* Publish Confirmation */}
      <ConfirmDialog
        open={!!publishId}
        onOpenChange={() => setPublishId(null)}
        title="Publish Paket Soal"
        description="Setelah dipublish, paket soal ini akan tersedia untuk siswa. Pastikan semua soal sudah lengkap."
        confirmText="Publish"
        onConfirm={() => publishMutation.mutate(publishId)}
      />
    </div>
  );
};

export default PaketSoalPage;