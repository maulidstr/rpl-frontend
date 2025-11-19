// src/features/admin/pages/JadwalPage.jsx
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import DataTable from '@/components/common/DataTable';
import ConfirmDialog from '@/components/common/ConfirmDialog';
import { toast } from '@/hooks/use-toast';
import { Plus, Edit, Trash2, Calendar, Clock } from 'lucide-react';
import { formatDate } from '@/lib/format';

const JadwalPage = () => {
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState('kelas');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [formData, setFormData] = useState({
    nama_kelas: '',
    tanggal: '',
    waktu_mulai: '',
    waktu_selesai: '',
    tipe: 'online',
    link_meeting: '',
    keterangan: '',
    status: 'scheduled',
  });

  const { data: kelasData } = useQuery({
    queryKey: ['jadwal-kelas'],
    queryFn: () => adminService.getJadwalKelas(),
  });

  const { data: tryoutData } = useQuery({
    queryKey: ['jadwal-tryout'],
    queryFn: () => adminService.getJadwalTryout(),
  });

  const createKelasMutation = useMutation({
    mutationFn: adminService.createJadwalKelas,
    onSuccess: () => {
      queryClient.invalidateQueries(['jadwal-kelas']);
      toast({ title: 'Jadwal kelas berhasil dibuat' });
      setIsDialogOpen(false);
      resetForm();
    },
  });

  const updateKelasMutation = useMutation({
    mutationFn: ({ id, data }) => adminService.updateJadwalKelas(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries(['jadwal-kelas']);
      toast({ title: 'Jadwal kelas berhasil diupdate' });
      setIsDialogOpen(false);
      resetForm();
    },
  });

  const deleteKelasMutation = useMutation({
    mutationFn: adminService.deleteJadwalKelas,
    onSuccess: () => {
      queryClient.invalidateQueries(['jadwal-kelas']);
      toast({ title: 'Jadwal kelas berhasil dihapus' });
      setDeleteId(null);
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      updateKelasMutation.mutate({ id: editingId, data: formData });
    } else {
      createKelasMutation.mutate(formData);
    }
  };

  const handleEdit = (jadwal) => {
    setEditingId(jadwal.id);
    setFormData({
      nama_kelas: jadwal.nama_kelas,
      tanggal: jadwal.tanggal,
      waktu_mulai: jadwal.waktu_mulai,
      waktu_selesai: jadwal.waktu_selesai,
      tipe: jadwal.tipe,
      link_meeting: jadwal.link_meeting || '',
      keterangan: jadwal.keterangan || '',
      status: jadwal.status,
    });
    setIsDialogOpen(true);
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({
      nama_kelas: '',
      tanggal: '',
      waktu_mulai: '',
      waktu_selesai: '',
      tipe: 'online',
      link_meeting: '',
      keterangan: '',
      status: 'scheduled',
    });
  };

  const kelasColumns = [
    {
      accessorKey: 'nama_kelas',
      header: 'Nama Kelas',
    },
    {
      accessorKey: 'tanggal',
      header: 'Tanggal',
      cell: ({ row }) => formatDate(row.original.tanggal),
    },
    {
      accessorKey: 'waktu_mulai',
      header: 'Waktu',
      cell: ({ row }) => `${row.original.waktu_mulai} - ${row.original.waktu_selesai}`,
    },
    {
      accessorKey: 'tipe',
      header: 'Tipe',
      cell: ({ row }) => (
        <Badge variant="outline" className="capitalize">
          {row.original.tipe}
        </Badge>
      ),
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => (
        <Badge
          variant={
            row.original.status === 'completed'
              ? 'success'
              : row.original.status === 'ongoing'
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
          <h1 className="text-3xl font-bold text-slate-900">Jadwal</h1>
          <p className="text-slate-600 mt-1">Kelola jadwal kelas dan tryout</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={resetForm}>
              <Plus className="w-4 h-4 mr-2" />
              Tambah Jadwal
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {editingId ? 'Edit Jadwal Kelas' : 'Tambah Jadwal Kelas'}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="nama_kelas">Nama Kelas</Label>
                <Input
                  id="nama_kelas"
                  value={formData.nama_kelas}
                  onChange={(e) =>
                    setFormData({ ...formData, nama_kelas: e.target.value })
                  }
                  required
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="tanggal">Tanggal</Label>
                  <Input
                    id="tanggal"
                    type="date"
                    value={formData.tanggal}
                    onChange={(e) =>
                      setFormData({ ...formData, tanggal: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="waktu_mulai">Waktu Mulai</Label>
                  <Input
                    id="waktu_mulai"
                    type="time"
                    value={formData.waktu_mulai}
                    onChange={(e) =>
                      setFormData({ ...formData, waktu_mulai: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="waktu_selesai">Waktu Selesai</Label>
                  <Input
                    id="waktu_selesai"
                    type="time"
                    value={formData.waktu_selesai}
                    onChange={(e) =>
                      setFormData({ ...formData, waktu_selesai: e.target.value })
                    }
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="link_meeting">Link Meeting (Zoom/GMeet)</Label>
                <Input
                  id="link_meeting"
                  value={formData.link_meeting}
                  onChange={(e) =>
                    setFormData({ ...formData, link_meeting: e.target.value })
                  }
                  placeholder="https://zoom.us/j/..."
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="keterangan">Keterangan</Label>
                <Textarea
                  id="keterangan"
                  value={formData.keterangan}
                  onChange={(e) =>
                    setFormData({ ...formData, keterangan: e.target.value })
                  }
                  rows={3}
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
                  disabled={
                    createKelasMutation.isPending || updateKelasMutation.isPending
                  }
                >
                  {createKelasMutation.isPending || updateKelasMutation.isPending
                    ? 'Menyimpan...'
                    : 'Simpan'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="kelas">Jadwal Kelas</TabsTrigger>
          <TabsTrigger value="tryout">Jadwal Tryout</TabsTrigger>
        </TabsList>

        <TabsContent value="kelas" className="mt-6">
          <DataTable
            columns={kelasColumns}
            data={kelasData?.data || []}
            searchPlaceholder="Cari jadwal kelas..."
          />
        </TabsContent>

        <TabsContent value="tryout" className="mt-6">
          <DataTable
            columns={kelasColumns}
            data={tryoutData?.data || []}
            searchPlaceholder="Cari jadwal tryout..."
          />
        </TabsContent>
      </Tabs>

      <ConfirmDialog
        open={!!deleteId}
        onOpenChange={() => setDeleteId(null)}
        title="Hapus Jadwal"
        description="Apakah Anda yakin ingin menghapus jadwal ini?"
        confirmText="Hapus"
        variant="destructive"
        onConfirm={() => deleteKelasMutation.mutate(deleteId)}
      />
    </div>
  );
};

export default JadwalPage;