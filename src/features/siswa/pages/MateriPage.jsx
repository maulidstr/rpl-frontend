// src/features/siswa/pages/MateriPage.jsx
import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { siswaService } from '@/api/services/siswaService';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import LoadingSpinner from '@/components/common/LoadingSpinner';
import { toast } from '@/hooks/use-toast';
import {
  FileVideo,
  FileText,
  Link as LinkIcon,
  Play,
  Download,
  CheckCircle,
  Clock,
} from 'lucide-react';

const MateriPage = () => {
  const queryClient = useQueryClient();
  const [selectedMateri, setSelectedMateri] = useState(null);
  const [isViewOpen, setIsViewOpen] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ['siswa-materi'],
    queryFn: siswaService.getMateri,
  });

  const updateProgressMutation = useMutation({
    mutationFn: ({ id, data }) => siswaService.updateProgressMateri(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries(['siswa-materi']);
      toast({ title: 'Progress berhasil diupdate' });
    },
  });

  const handleViewMateri = (materi) => {
    setSelectedMateri(materi);
    setIsViewOpen(true);

    // Update progress saat membuka materi
    if (!materi.is_completed) {
      updateProgressMutation.mutate({
        id: materi.id,
        data: { progress_percentage: 50 },
      });
    }
  };

  const handleCompleteMateri = () => {
    updateProgressMutation.mutate({
      id: selectedMateri.id,
      data: {
        is_completed: true,
        progress_percentage: 100,
      },
    });
    setIsViewOpen(false);
  };

  const getMateriIcon = (tipe) => {
    switch (tipe) {
      case 'video':
        return <FileVideo className="w-6 h-6 text-blue-600" />;
      case 'pdf':
        return <FileText className="w-6 h-6 text-red-600" />;
      case 'link':
        return <LinkIcon className="w-6 h-6 text-green-600" />;
      default:
        return null;
    }
  };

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
        <h1 className="text-3xl font-bold text-slate-900">Materi Pembelajaran</h1>
        <p className="text-slate-600 mt-1">
          Akses materi video dan dokumen untuk belajar
        </p>
      </div>

      {/* Progress Summary */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-slate-600">Total Progress</p>
              <p className="text-2xl font-bold text-primary">
                {data?.data?.filter((m) => m.is_completed).length || 0} /{' '}
                {data?.data?.length || 0} Materi
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-slate-600">Persentase</p>
              <p className="text-2xl font-bold text-primary">
                {data?.data?.length > 0
                  ? Math.round(
                      (data.data.filter((m) => m.is_completed).length /
                        data.data.length) *
                        100
                    )
                  : 0}
                %
              </p>
            </div>
          </div>
          <Progress
            value={
              data?.data?.length > 0
                ? (data.data.filter((m) => m.is_completed).length /
                    data.data.length) *
                  100
                : 0
            }
          />
        </CardContent>
      </Card>

      {/* Materi List */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data?.data?.map((materi) => (
          <Card
            key={materi.id}
            className="hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => handleViewMateri(materi)}
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                      materi.tipe_materi === 'video'
                        ? 'bg-blue-100'
                        : materi.tipe_materi === 'pdf'
                        ? 'bg-red-100'
                        : 'bg-green-100'
                    }`}
                  >
                    {getMateriIcon(materi.tipe_materi)}
                  </div>
                  <CardTitle className="text-base">{materi.judul}</CardTitle>
                </div>
                {materi.is_completed && (
                  <CheckCircle className="w-5 h-5 text-green-600" />
                )}
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600 mb-4 line-clamp-2">
                {materi.deskripsi}
              </p>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-600">Progress</span>
                    <span className="font-semibold">
                      {materi.progress_percentage}%
                    </span>
                  </div>
                  <Progress value={materi.progress_percentage} />
                </div>
                <div className="flex items-center justify-between text-sm">
                  <Badge variant="outline" className="capitalize">
                    {materi.tipe_materi}
                  </Badge>
                  {!materi.is_completed && (
                    <div className="flex items-center gap-1 text-slate-600">
                      <Clock className="w-4 h-4" />
                      <span>Belum selesai</span>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* View Materi Dialog */}
      <Dialog open={isViewOpen} onOpenChange={setIsViewOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{selectedMateri?.judul}</DialogTitle>
          </DialogHeader>
          {selectedMateri && (
            <div className="space-y-6">
              {/* Deskripsi */}
              <div>
                <p className="text-slate-600">{selectedMateri.deskripsi}</p>
              </div>

              {/* Content based on type */}
              {selectedMateri.tipe_materi === 'video' && (
                <div className="aspect-video bg-slate-900 rounded-lg overflow-hidden">
                  {selectedMateri.link_video?.includes('youtube.com') ? (
                    <iframe
                      src={`https://www.youtube.com/embed/${
                        selectedMateri.link_video.split('v=')[1]?.split('&')[0]
                      }`}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <div className="text-center text-white">
                        <Play className="w-16 h-16 mx-auto mb-4" />
                        <p>Video Player</p>
                        <Button
                          variant="secondary"
                          className="mt-4"
                          onClick={() => window.open(selectedMateri.link_video, '_blank')}
                        >
                          Buka Video
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {selectedMateri.tipe_materi === 'pdf' && (
                <div className="border rounded-lg p-6 text-center">
                  <FileText className="w-16 h-16 mx-auto mb-4 text-red-600" />
                  <p className="text-lg font-semibold mb-4">Dokumen PDF</p>
                  <Button
                    onClick={() => window.open(selectedMateri.file_pdf, '_blank')}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download PDF
                  </Button>
                </div>
              )}

              {selectedMateri.tipe_materi === 'link' && (
                <div className="border rounded-lg p-6 text-center">
                  <LinkIcon className="w-16 h-16 mx-auto mb-4 text-green-600" />
                  <p className="text-lg font-semibold mb-4">Link Eksternal</p>
                  <Button
                    onClick={() =>
                      window.open(selectedMateri.link_eksternal, '_blank')
                    }
                  >
                    Buka Link
                  </Button>
                </div>
              )}

              {/* Progress */}
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Progress Anda</span>
                  <span className="text-sm font-semibold">
                    {selectedMateri.progress_percentage}%
                  </span>
                </div>
                <Progress value={selectedMateri.progress_percentage} />
              </div>

              {/* Actions */}
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsViewOpen(false)}>
                  Tutup
                </Button>
                {!selectedMateri.is_completed && (
                  <Button onClick={handleCompleteMateri}>
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Tandai Selesai
                  </Button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default MateriPage;