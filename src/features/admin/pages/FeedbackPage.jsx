// src/features/admin/pages/FeedbackPage.jsx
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
import { Plus, Edit, Trash2, MessageSquare } from 'lucide-react';
import { formatDate } from '@/lib/format';

const FeedbackPage = () => {
  const queryClient = useQueryClient();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [formData, setFormData] = useState({
    siswa_id: '',
    kategori: 'akademik',
    feedback: '',
    saran: '',
  });

  const { data, isLoading } = useQuery({
    queryKey: ['admin-feedback'],
    queryFn: () => adminService.getFeedback(),
  });

  const { data: siswaList } = useQuery({
    queryKey: ['siswa-list'],
    queryFn: () => adminService.getSiswa(),
  });

  const createMutation = useMutation({
    mutationFn: adminService.createFeedback,
    onSuccess: () => {
      queryClient.invalidateQueries(['admin-feedback']);
      toast({ title: 'Feedback berhasil dibuat' });
      setIsDialogOpen(false);
      resetForm();
    },
    onError: (error) => {
      toast({
        title: 'Gagal membuat feedback',
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => adminService.updateFeedback(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries(['admin-feedback']);
      toast({ title: 'Feedback berhasil diupdate' });
      setIsDialogOpen(false);
      resetForm();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: adminService.deleteFeedback,
    onSuccess: () => {
      queryClient.invalidateQueries(['admin-feedback']);
      toast({ title: 'Feedback berhasil dihapus' });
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

  const handleEdit = (feedback) => {
    setEditingId(feedback.id);
    setFormData({
      siswa_id: feedback.siswa_id,
      kategori: feedback.kategori,
      feedback: feedback.feedback,
      saran: feedback.saran || '',
    });
    setIsDialogOpen(true);
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({
      siswa_id: '',
      kategori: 'akademik',
      feedback: '',
      saran: '',
    });
  };

  const columns = [
    {
      accessorKey: 'siswa.name',
      header: 'Nama Siswa',
      cell: ({ row }) => row.original.siswa?.name || '-',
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
      accessorKey: 'feedback',
      header: 'Feedback',
      cell: ({ row }) => (
        <p className="max-w-md truncate">{row.original.feedback}</p>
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
          <h1 className="text-3xl font-bold text-slate-900">Feedback Siswa</h1>
          <p className="text-slate-600 mt-1">
            Kelola feedback dan evaluasi siswa
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={resetForm}>
              <Plus className="w-4 h-4 mr-2" />
              Tambah Feedback
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {editingId ? 'Edit Feedback' : 'Tambah Feedback'}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="siswa_id">Pilih Siswa</Label>
                <Select
                  value={formData.siswa_id?.toString()}
                  onValueChange={(value) =>
                    setFormData({ ...formData, siswa_id: parseInt(value) })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih siswa..." />
                  </SelectTrigger>
                  <SelectContent>
                    {siswaList?.data?.map((siswa) => (
                      <SelectItem key={siswa.id} value={siswa.id.toString()}>
                        {siswa.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="kategori">Kategori</Label>
                <Select
                  value={formData.kategori}
                  onValueChange={(value) =>
                    setFormData({ ...formData, kategori: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="akademik">Akademik</SelectItem>
                    <SelectItem value="sikap">Sikap</SelectItem>
                    <SelectItem value="kehadiran">Kehadiran</SelectItem>
                    <SelectItem value="umum">Umum</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="feedback">Feedback</Label>
                <Textarea
                  id="feedback"
                  value={formData.feedback}
                  onChange={(e) =>
                    setFormData({ ...formData, feedback: e.target.value })
                  }
                  rows={4}
                  placeholder="Tuliskan feedback untuk siswa..."
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="saran">Saran Perbaikan</Label>
                <Textarea
                  id="saran"
                  value={formData.saran}
                  onChange={(e) =>
                    setFormData({ ...formData, saran: e.target.value })
                  }
                  rows={3}
                  placeholder="Saran untuk perbaikan..."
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
        searchPlaceholder="Cari feedback..."
      />

      <ConfirmDialog
        open={!!deleteId}
        onOpenChange={() => setDeleteId(null)}
        title="Hapus Feedback"
        description="Apakah Anda yakin ingin menghapus feedback ini?"
        confirmText="Hapus"
        variant="destructive"
        onConfirm={() => deleteMutation.mutate(deleteId)}
      />
    </div>
  );
};

export default FeedbackPage;