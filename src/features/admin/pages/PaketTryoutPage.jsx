import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adminService } from '@/api/services/adminService';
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
import { Plus, Edit, Trash2, Eye } from 'lucide-react';
import { formatRupiah, formatDate } from '@/lib/format';

const PaketTryoutPage = () => {
  const queryClient = useQueryClient();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [formData, setFormData] = useState({
    nama_paket: '',
    deskripsi: '',
    durasi_menit: '',
    harga: '',
    status: 'active',
    tanggal_mulai: '',
    tanggal_selesai: '',
    jumlah_soal: '',
  });

  // Fetch paket tryout
  const { data, isLoading } = useQuery({
    queryKey: ['paket-tryout'],
    queryFn: () => adminService.getPaketTryout(),
  });

  // Create mutation
  const createMutation = useMutation({
    mutationFn: adminService.createPaketTryout,
    onSuccess: () => {
      queryClient.invalidateQueries(['paket-tryout']);
      toast({ title: 'Paket tryout berhasil dibuat' });
      setIsDialogOpen(false);
      resetForm();
    },
    onError: (error) => {
      toast({
        title: 'Gagal membuat paket tryout',
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  // Update mutation
  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => adminService.updatePaketTryout(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries(['paket-tryout']);
      toast({ title: 'Paket tryout berhasil diupdate' });
      setIsDialogOpen(false);
      resetForm();
    },
    onError: (error) => {
      toast({
        title: 'Gagal mengupdate paket tryout',
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: adminService.deletePaketTryout,
    onSuccess: () => {
      queryClient.invalidateQueries(['paket-tryout']);
      toast({ title: 'Paket tryout berhasil dihapus' });
      setDeleteId(null);
    },
    onError: (error) => {
      toast({
        title: 'Gagal menghapus paket tryout',
        description: error.message,
        variant: 'destructive',
      });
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
      nama_paket: paket.nama_paket,
      deskripsi: paket.deskripsi,
      durasi_menit: paket.durasi_menit,
      harga: paket.harga,
      status: paket.status,
      tanggal_mulai: paket.tanggal_mulai,
      tanggal_selesai: paket.tanggal_selesai,
      jumlah_soal: paket.jumlah_soal,
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (id) => {
    setDeleteId(id);
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({
      nama_paket: '',
      deskripsi: '',
      durasi_menit: '',
      harga: '',
      status: 'active',
      tanggal_mulai: '',
      tanggal_selesai: '',
      jumlah_soal: '',
    });
  };

  const columns = [
    {
      accessorKey: 'nama_paket',
      header: 'Nama Paket',
    },
    {
      accessorKey: 'durasi_menit',
      header: 'Durasi',
      cell: ({ row }) => `${row.original.durasi_menit} menit`,
    },
    {
      accessorKey: 'harga',
      header: 'Harga',
      cell: ({ row }) => formatRupiah(row.original.harga),
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => (
        <Badge
          variant={row.original.status === 'active' ? 'success' : 'secondary'}
        >
          {row.original.status}
        </Badge>
      ),
    },
    {
      accessorKey: 'jumlah_siswa',
      header: 'Siswa',
    },
    {
      id: 'actions',
      header: 'Aksi',
      cell: ({ row }) => (
        <div className="flex gap-2">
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
            onClick={() => handleDelete(row.original.id)}
            className="text-red-600 hover:text-red-700"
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
          <h1 className="text-3xl font-bold text-slate-900">Paket Tryout</h1>
          <p className="text-slate-600 mt-1">
            Kelola paket tryout untuk siswa
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={resetForm}>
              <Plus className="w-4 h-4 mr-2" />
              Tambah Paket
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {editingId ? 'Edit Paket Tryout' : 'Tambah Paket Tryout'}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nama_paket">Nama Paket</Label>
                  <Input
                    id="nama_paket"
                    value={formData.nama_paket}
                    onChange={(e) =>
                      setFormData({ ...formData, nama_paket: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <Select
                    value={formData.status}
                    onValueChange={(value) =>
                      setFormData({ ...formData, status: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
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

              <div className="grid grid-cols-3 gap-4">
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
                <div className="space-y-2">
                  <Label htmlFor="harga">Harga</Label>
                  <Input
                    id="harga"
                    type="number"
                    value={formData.harga}
                    onChange={(e) =>
                      setFormData({ ...formData, harga: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="jumlah_soal">Jumlah Soal</Label>
                  <Input
                    id="jumlah_soal"
                    type="number"
                    value={formData.jumlah_soal}
                    onChange={(e) =>
                      setFormData({ ...formData, jumlah_soal: e.target.value })
                    }
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="tanggal_mulai">Tanggal Mulai</Label>
                  <Input
                    id="tanggal_mulai"
                    type="date"
                    value={formData.tanggal_mulai}
                    onChange={(e) =>
                      setFormData({ ...formData, tanggal_mulai: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tanggal_selesai">Tanggal Selesai</Label>
                  <Input
                    id="tanggal_selesai"
                    type="date"
                    value={formData.tanggal_selesai}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        tanggal_selesai: e.target.value,
                      })
                    }
                    required
                  />
                </div>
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
                  disabled={
                    createMutation.isPending || updateMutation.isPending
                  }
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
        searchPlaceholder="Cari paket tryout..."
      />

      {/* Delete Confirmation */}
      <ConfirmDialog
        open={!!deleteId}
        onOpenChange={() => setDeleteId(null)}
        title="Hapus Paket Tryout"
        description="Apakah Anda yakin ingin menghapus paket tryout ini? Tindakan ini tidak dapat dibatalkan."
        confirmText="Hapus"
        variant="destructive"
        onConfirm={() => {
          deleteMutation.mutate(deleteId);
        }}
      />
    </div>
  );
};

export default PaketTryoutPage;