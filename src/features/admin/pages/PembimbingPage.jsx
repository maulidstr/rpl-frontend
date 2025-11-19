// src/features/admin/pages/PembimbingPage.jsx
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
import { Badge } from '@/components/ui/badge';
import DataTable from '@/components/common/DataTable';
import ConfirmDialog from '@/components/common/ConfirmDialog';
import { toast } from '@/hooks/use-toast';
import { Plus, Edit, Trash2, Star } from 'lucide-react';

const PembimbingPage = () => {
  const queryClient = useQueryClient();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    spesialisasi: '',
    pengalaman: '',
    pendidikan: '',
  });

  const { data, isLoading } = useQuery({
    queryKey: ['admin-pembimbing'],
    queryFn: () => adminService.getPembimbing(),
  });

  const createMutation = useMutation({
    mutationFn: adminService.createPembimbing,
    onSuccess: () => {
      queryClient.invalidateQueries(['admin-pembimbing']);
      toast({ title: 'Pembimbing berhasil dibuat' });
      setIsDialogOpen(false);
      resetForm();
    },
    onError: (error) => {
      toast({
        title: 'Gagal membuat pembimbing',
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => adminService.updatePembimbing(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries(['admin-pembimbing']);
      toast({ title: 'Pembimbing berhasil diupdate' });
      setIsDialogOpen(false);
      resetForm();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: adminService.deletePembimbing,
    onSuccess: () => {
      queryClient.invalidateQueries(['admin-pembimbing']);
      toast({ title: 'Pembimbing berhasil dihapus' });
      setDeleteId(null);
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

  const handleEdit = (pembimbing) => {
    setEditingId(pembimbing.id);
    setFormData({
      name: pembimbing.user?.name || '',
      email: pembimbing.user?.email || '',
      password: '',
      phone: pembimbing.user?.phone || '',
      spesialisasi: pembimbing.spesialisasi || '',
      pengalaman: pembimbing.pengalaman || '',
      pendidikan: pembimbing.pendidikan || '',
    });
    setIsDialogOpen(true);
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({
      name: '',
      email: '',
      password: '',
      phone: '',
      spesialisasi: '',
      pengalaman: '',
      pendidikan: '',
    });
  };

  const columns = [
    {
      accessorKey: 'user.name',
      header: 'Nama',
      cell: ({ row }) => row.original.user?.name,
    },
    {
      accessorKey: 'user.email',
      header: 'Email',
      cell: ({ row }) => row.original.user?.email,
    },
    {
      accessorKey: 'spesialisasi',
      header: 'Spesialisasi',
    },
    {
      accessorKey: 'rating',
      header: 'Rating',
      cell: ({ row }) => (
        <div className="flex items-center gap-1">
          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          <span>{row.original.rating || '0.0'}</span>
        </div>
      ),
    },
    {
      accessorKey: 'jumlah_siswa',
      header: 'Jumlah Siswa',
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => (
        <Badge
          variant={
            row.original.status === 'available'
              ? 'success'
              : row.original.status === 'busy'
              ? 'default'
              : 'secondary'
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
          <Button size="sm" variant="ghost" onClick={() => handleEdit(row.original)}>
            <Edit className="w-4 h-4" />
          </Button>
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
          <h1 className="text-3xl font-bold text-slate-900">Manajemen Pembimbing</h1>
          <p className="text-slate-600 mt-1">Kelola data pembimbing/mentor</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={resetForm}>
              <Plus className="w-4 h-4 mr-2" />
              Tambah Pembimbing
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {editingId ? 'Edit Pembimbing' : 'Tambah Pembimbing'}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nama Lengkap</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">No. Telepon</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                  />
                </div>
              </div>

              {!editingId && (
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    value={formData.password}
                    onChange={(e) =>
                      setFormData({ ...formData, password: e.target.value })
                    }
                    required={!editingId}
                  />
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="spesialisasi">Spesialisasi</Label>
                <Input
                  id="spesialisasi"
                  value={formData.spesialisasi}
                  onChange={(e) =>
                    setFormData({ ...formData, spesialisasi: e.target.value })
                  }
                  placeholder="Misal: Matematika, Fisika, Kimia"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="pendidikan">Pendidikan</Label>
                <Input
                  id="pendidikan"
                  value={formData.pendidikan}
                  onChange={(e) =>
                    setFormData({ ...formData, pendidikan: e.target.value })
                  }
                  placeholder="Misal: S1 Matematika ITB"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="pengalaman">Pengalaman</Label>
                <Textarea
                  id="pengalaman"
                  value={formData.pengalaman}
                  onChange={(e) =>
                    setFormData({ ...formData, pengalaman: e.target.value })
                  }
                  rows={3}
                  placeholder="Jelaskan pengalaman mengajar..."
                />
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

      <DataTable
        columns={columns}
        data={data?.data || []}
        searchPlaceholder="Cari pembimbing..."
      />

      <ConfirmDialog
        open={!!deleteId}
        onOpenChange={() => setDeleteId(null)}
        title="Hapus Pembimbing"
        description="Apakah Anda yakin ingin menghapus pembimbing ini?"
        confirmText="Hapus"
        variant="destructive"
        onConfirm={() => deleteMutation.mutate(deleteId)}
      />
    </div>
  );
};

export default PembimbingPage;