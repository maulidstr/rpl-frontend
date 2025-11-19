import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { pembuatSoalService } from '@/api/services/pembuatSoalService';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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
import { toast } from '@/hooks/use-toast';
import { Plus, Edit, Trash2, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SoalPage = () => {
  const { id: paketSoalId } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    paket_soal_id: paketSoalId,
    nomor_soal: '',
    pertanyaan: '',
    tipe_soal: 'pilihan_ganda',
    pembahasan: '',
    poin: 1,
    opsi_jawaban: [
      { opsi: 'A', teks_opsi: '', is_correct: false },
      { opsi: 'B', teks_opsi: '', is_correct: false },
      { opsi: 'C', teks_opsi: '', is_correct: false },
      { opsi: 'D', teks_opsi: '', is_correct: false },
      { opsi: 'E', teks_opsi: '', is_correct: false },
    ],
  });

  // Fetch soal
  const { data: soalData } = useQuery({
    queryKey: ['soal', paketSoalId],
    queryFn: () => pembuatSoalService.getSoalByPaket(paketSoalId),
  });

  // Create mutation
  const createMutation = useMutation({
    mutationFn: pembuatSoalService.createSoal,
    onSuccess: () => {
      queryClient.invalidateQueries(['soal', paketSoalId]);
      toast({ title: 'Soal berhasil dibuat' });
      setIsDialogOpen(false);
      resetForm();
    },
    onError: (error) => {
      toast({
        title: 'Gagal membuat soal',
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  // Update mutation
  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => pembuatSoalService.updateSoal(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries(['soal', paketSoalId]);
      toast({ title: 'Soal berhasil diupdate' });
      setIsDialogOpen(false);
      resetForm();
    },
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: pembuatSoalService.deleteSoal,
    onSuccess: () => {
      queryClient.invalidateQueries(['soal', paketSoalId]);
      toast({ title: 'Soal berhasil dihapus' });
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validasi: harus ada 1 jawaban benar
    const hasCorrectAnswer = formData.opsi_jawaban.some(opsi => opsi.is_correct);
    if (!hasCorrectAnswer) {
      toast({
        title: 'Validasi Gagal',
        description: 'Harus ada minimal 1 jawaban yang benar',
        variant: 'destructive',
      });
      return;
    }

    if (editingId) {
      updateMutation.mutate({ id: editingId, data: formData });
    } else {
      createMutation.mutate(formData);
    }
  };

  const handleOpsiChange = (index, field, value) => {
    const newOpsi = [...formData.opsi_jawaban];
    newOpsi[index][field] = value;
    setFormData({ ...formData, opsi_jawaban: newOpsi });
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({
      paket_soal_id: paketSoalId,
      nomor_soal: (soalData?.data?.length || 0) + 1,
      pertanyaan: '',
      tipe_soal: 'pilihan_ganda',
      pembahasan: '',
      poin: 1,
      opsi_jawaban: [
        { opsi: 'A', teks_opsi: '', is_correct: false },
        { opsi: 'B', teks_opsi: '', is_correct: false },
        { opsi: 'C', teks_opsi: '', is_correct: false },
        { opsi: 'D', teks_opsi: '', is_correct: false },
        { opsi: 'E', teks_opsi: '', is_correct: false },
      ],
    });
  };

  const handleEdit = (soal) => {
    setEditingId(soal.id);
    setFormData({
      paket_soal_id: paketSoalId,
      nomor_soal: soal.nomor_soal,
      pertanyaan: soal.pertanyaan,
      tipe_soal: soal.tipe_soal,
      pembahasan: soal.pembahasan || '',
      poin: soal.poin,
      opsi_jawaban: soal.opsi_jawaban || [
        { opsi: 'A', teks_opsi: '', is_correct: false },
        { opsi: 'B', teks_opsi: '', is_correct: false },
        { opsi: 'C', teks_opsi: '', is_correct: false },
        { opsi: 'D', teks_opsi: '', is_correct: false },
        { opsi: 'E', teks_opsi: '', is_correct: false },
      ],
    });
    setIsDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Button
            variant="ghost"
            onClick={() => navigate('/pembuat-soal/paket-soal')}
            className="mb-2"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Kembali
          </Button>
          <h1 className="text-3xl font-bold text-slate-900">Kelola Soal</h1>
          <p className="text-slate-600 mt-1">
            Total Soal: {soalData?.data?.length || 0}
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={resetForm}>
              <Plus className="w-4 h-4 mr-2" />
              Tambah Soal
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingId ? 'Edit Soal' : 'Tambah Soal'}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nomor_soal">Nomor Soal</Label>
                  <Input
                    id="nomor_soal"
                    type="number"
                    value={formData.nomor_soal}
                    onChange={(e) =>
                      setFormData({ ...formData, nomor_soal: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="poin">Poin</Label>
                  <Input
                    id="poin"
                    type="number"
                    value={formData.poin}
                    onChange={(e) =>
                      setFormData({ ...formData, poin: e.target.value })
                    }
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="pertanyaan">Pertanyaan</Label>
                <Textarea
                  id="pertanyaan"
                  value={formData.pertanyaan}
                  onChange={(e) =>
                    setFormData({ ...formData, pertanyaan: e.target.value })
                  }
                  rows={4}
                  required
                />
              </div>

              <div className="space-y-4">
                <Label>Opsi Jawaban</Label>
                {formData.opsi_jawaban.map((opsi, index) => (
                  <div key={index} className="flex gap-2 items-start">
                    <div className="w-12 pt-2">
                      <span className="font-semibold">{opsi.opsi}.</span>
                    </div>
                    <Input
                      value={opsi.teks_opsi}
                      onChange={(e) =>
                        handleOpsiChange(index, 'teks_opsi', e.target.value)
                      }
                      placeholder={`Opsi ${opsi.opsi}`}
                      className="flex-1"
                      required
                    />
                    <div className="flex items-center pt-2">
                      <Checkbox
                        checked={opsi.is_correct}
                        onCheckedChange={(checked) =>
                          handleOpsiChange(index, 'is_correct', checked)
                        }
                      />
                      <Label className="ml-2 text-sm">Benar</Label>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <Label htmlFor="pembahasan">Pembahasan</Label>
                <Textarea
                  id="pembahasan"
                  value={formData.pembahasan}
                  onChange={(e) =>
                    setFormData({ ...formData, pembahasan: e.target.value })
                  }
                  rows={4}
                  placeholder="Jelaskan jawaban yang benar..."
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

      {/* List Soal */}
      <div className="space-y-4">
        {soalData?.data?.map((soal) => (
          <Card key={soal.id}>
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-base">
                    Soal #{soal.nomor_soal}
                  </CardTitle>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleEdit(soal)}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => deleteMutation.mutate(soal.id)}
                    className="text-red-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-slate-700 mb-4">{soal.pertanyaan}</p>
              <div className="space-y-2">
                {soal.opsi_jawaban?.map((opsi) => (
                  <div
                    key={opsi.id}
                    className={`p-2 rounded ${
                      opsi.is_correct
                        ? 'bg-green-50 border border-green-200'
                        : 'bg-slate-50'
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
              {soal.pembahasan && (
                <div className="mt-4 p-3 bg-blue-50 rounded">
                  <p className="text-sm font-semibold text-blue-900 mb-1">
                    Pembahasan:
                  </p>
                  <p className="text-sm text-blue-800">{soal.pembahasan}</p>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default SoalPage;