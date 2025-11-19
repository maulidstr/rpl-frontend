// src/features/admin/pages/MateriPage.jsx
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
import { Plus, Edit, Trash2, FileVideo, FileText, Link as LinkIcon } from 'lucide-react';

const MateriPage = () => {
  const queryClient = useQueryClient();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [formData, setFormData] = useState({
    judul: '',
    deskripsi: '',
    tipe_materi: 'video',
    link_video: '',
    file_pdf: null,
    link_eksternal: '',
    urutan: 1,
    status: 'active',
  });

  const { data, isLoading } = useQuery({
    queryKey: ['admin-materi'],
    queryFn: () => adminService.getMateri(),
  });

  const createMutation = useMutation({
    mutationFn: adminService.createMateri,
    onSuccess: () => {
      queryClient.invalidateQueries(['admin-materi']);
      toast({ title: 'Materi berhasil dibuat' });
      setIsDialogOpen(false);
      resetForm();
    },
    onError: (error) => {
      toast({
        title: 'Gagal membuat materi',
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => adminService.updateMateri(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries(['admin-materi']);
      toast({ title: 'Materi berhasil diupdate' });
      setIsDialogOpen(false);
      resetForm();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: adminService.deleteMateri,
    onSuccess: () => {
      queryClient.invalidateQueries(['admin-materi']);
      toast({ title: 'Materi berhasil dihapus' });
      setDeleteId(null);
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Create FormData for file upload
    const submitData = new FormData();
    Object.keys(formData).forEach(key => {
      if (formData[key] !== null) {
        submitData.append(key, formData[key]);
      }
    });

    if (editingId) {
      updateMutation.mutate({ id: editingId, data: submitData });
    } else {
      createMutation.mutate(submitData);
    }
  };

  const handleEdit = (materi) => {
    setEditingId(materi.id);
    setFormData({
      judul: materi.judul,
      deskripsi: materi.deskripsi,
      tipe_materi: materi.tipe_materi,
      link_video: materi.link_video || '',
      link_eksternal: materi.link_eksternal || '',
      urutan: materi.urutan,
      status: materi.status,
      file_pdf: null,
    });
    setIsDialogOpen(true);
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({
      judul: '',
      deskripsi: '',
      tipe_materi: 'video',
      link_video: '',
      file_pdf: null,
      link_eksternal: '',
      urutan: 1,
      status: 'active',
    });
  };

  const getMateriIcon = (tipe) => {
    switch (tipe) {
      case 'video':
        return <FileVideo className="w-4 h-4" />;
      case 'pdf':
        return <FileText className="w-4 h-4" />;
      case 'link':
        return <LinkIcon className="w-4 h-4" />;
      default:
        return null;
    }
  };

  const columns = [
    {
      accessorKey: 'judul',
      header: 'Judul Materi',
    },
    {
      accessorKey: 'tipe_materi',
      header: 'Tipe',
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          {getMateriIcon(row.original.tipe_materi)}
          <span className="capitalize">{row.original.tipe_materi}</span>
        </div>
      ),
    },
    {
      accessorKey: 'urutan',
      header: 'Urutan',
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => (
        <Badge variant={row.original.status === 'active' ? 'success' : 'secondary'}>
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
          <h1 className="text-3xl font-bold text-slate-900">Materi</h1>
          <p className="text-slate-600 mt-1">Kelola materi pembelajaran</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={resetForm}>
              <Plus className="w-4 h-4 mr-2" />
              Tambah Materi
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{editingId ? 'Edit Materi' : 'Tambah Materi'}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="judul">Judul Materi</Label>
                <Input
                  id="judul"
                  value={formData.judul}
                  onChange={(e) => setFormData({ ...formData, judul: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="deskripsi">Deskripsi</Label>
                <Textarea
                  id="deskripsi"
                  value={formData.deskripsi}
                  onChange={(e) => setFormData({ ...formData, deskripsi: e.target.value })}
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="tipe_materi">Tipe Materi</Label>
                  <Select
                    value={formData.tipe_materi}
                    onValueChange={(value) =>
                      setFormData({ ...formData, tipe_materi: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="video">Video</SelectItem>
                      <SelectItem value="pdf">PDF</SelectItem>
                      <SelectItem value="link">Link Eksternal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="urutan">Urutan</Label>
                  <Input
                    id="urutan"
                    type="number"
                    value={formData.urutan}
                    onChange={(e) => setFormData({ ...formData, urutan: e.target.value })}
                    required
                  />
                </div>
              </div>

              {formData.tipe_materi === 'video' && (
                <div className="space-y-2">
                  <Label htmlFor="link_video">Link Video (YouTube/Vimeo)</Label>
                  <Input
                    id="link_video"
                    value={formData.link_video}
                    onChange={(e) =>
                      setFormData({ ...formData, link_video: e.target.value })
                    }
                    placeholder="https://www.youtube.com/watch?v=..."
                  />
                </div>
              )}

              {formData.tipe_materi === 'pdf' && (
                <div className="space-y-2">
                  <Label htmlFor="file_pdf">Upload PDF</Label>
                  <Input
                    id="file_pdf"
                    type="file"
                    accept=".pdf"
                    onChange={(e) =>
                      setFormData({ ...formData, file_pdf: e.target.files[0] })
                    }
                  />
                </div>
              )}

              {formData.tipe_materi === 'link' && (
                <div className="space-y-2">
                  <Label htmlFor="link_eksternal">Link Eksternal</Label>
                  <Input
                    id="link_eksternal"
                    value={formData.link_eksternal}
                    onChange={(e) =>
                      setFormData({ ...formData, link_eksternal: e.target.value })
                    }
                    placeholder="https://..."
                  />
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select
                  value={formData.status}
                  onValueChange={(value) => setFormData({ ...formData, status: value })}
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
        searchPlaceholder="Cari materi..."
      />

      <ConfirmDialog
        open={!!deleteId}
        onOpenChange={() => setDeleteId(null)}
        title="Hapus Materi"
        description="Apakah Anda yakin ingin menghapus materi ini?"
        confirmText="Hapus"
        variant="destructive"
        onConfirm={() => deleteMutation.mutate(deleteId)}
      />
    </div>
  );
};

export default MateriPage;