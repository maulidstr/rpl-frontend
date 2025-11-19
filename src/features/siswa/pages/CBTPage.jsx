import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useMutation, useQuery } from '@tanstack/react-query';
import { siswaService } from '@/api/services/siswaService';
import { useCBTStore } from '@/store/cbtStore';
import { useCBTSession } from '@/features/cbt/hooks/useCBTSession';
import { useFullscreen } from '@/features/cbt/hooks/useFullscreen';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import ConfirmDialog from '@/components/common/ConfirmDialog';
import CBTTimer from '@/features/cbt/components/CBTTimer';
import CBTQuestion from '@/features/cbt/components/CBTQuestion';
import CBTNavigation from '@/features/cbt/components/CBTNavigation';
import CBTSummary from '@/features/cbt/components/CBTSummary';
import LoadingSpinner from '@/components/common/LoadingSpinner';
import { toast } from '@/hooks/use-toast';
import { AlertCircle, Flag, Send } from 'lucide-react';

const CBTPage = () => {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const {
    session,
    currentSoal,
    jawaban,
    ragu,
    violations,
    toggleRagu,
    setSubmitting,
    reset,
  } = useCBTStore();

  const [isSubmitDialogOpen, setIsSubmitDialogOpen] = useState(false);
  const [violationWarning, setViolationWarning] = useState(false);

  const { fetchSoal, handleSelectJawaban, handleViolation } =
    useCBTSession(sessionId);

  // Fullscreen handler
  const { isFullscreen, enterFullscreen, exitFullscreen } = useFullscreen(() => {
    handleViolation();
    setViolationWarning(true);
    toast({
      title: 'Peringatan!',
      description: 'Jangan keluar dari fullscreen atau tab akan tercatat sebagai pelanggaran.',
      variant: 'destructive',
    });
    setTimeout(() => setViolationWarning(false), 5000);
  });

  // Fetch session info
  const { data: sessionData, isLoading } = useQuery({
    queryKey: ['cbt-session', sessionId],
    queryFn: () => siswaService.getSoal(sessionId, 1),
    onSuccess: (data) => {
      if (data.success) {
        // Initialize session
        useCBTStore.getState().setSession({
          session_id: sessionId,
          paket_soal: data.data.paket_soal || {},
          waktu_mulai: new Date(),
          sisa_waktu_detik: data.data.sisa_waktu || 3600,
        });
        fetchSoal(1);
      }
    },
  });

  // Submit tryout mutation
  const submitMutation = useMutation({
    mutationFn: siswaService.submitTryout,
    onSuccess: (data) => {
      toast({ title: 'Tryout berhasil disubmit!' });
      reset();
      exitFullscreen();
      navigate(`/siswa/tryout/${sessionId}/review`);
    },
    onError: (error) => {
      toast({
        title: 'Gagal submit tryout',
        description: error.message,
        variant: 'destructive',
      });
      setSubmitting(false);
    },
  });

  // Handle time up
  const handleTimeUp = () => {
    toast({
      title: 'Waktu Habis!',
      description: 'Tryout akan otomatis disubmit.',
    });
    handleSubmit();
  };

  // Handle submit
  const handleSubmit = () => {
    setSubmitting(true);
    submitMutation.mutate({
      session_id: sessionId,
      fullscreen_violations: violations,
    });
  };

  // Enter fullscreen on mount
  useEffect(() => {
    enterFullscreen();

    return () => {
      exitFullscreen();
    };
  }, [enterFullscreen, exitFullscreen]);

  // Prevent page reload/close
  useEffect(() => {
    const handleBeforeUnload = (e) => {
      e.preventDefault();
      e.returnValue = '';
      return '';
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const totalSoal = sessionData?.data?.total_soal || 0;
  const currentIndex = useCBTStore.getState().currentSoalIndex;

  return (
    <div className="min-h-screen bg-slate-900 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg p-4 mb-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-slate-900">
                {session?.paket_soal?.nama_paket_soal}
              </h1>
              <p className="text-sm text-slate-600">
                {session?.paket_soal?.mata_pelajaran}
              </p>
            </div>
            <CBTTimer onTimeUp={handleTimeUp} />
          </div>
        </div>

        {/* Violation Warning */}
        {violationWarning && (
          <Alert variant="destructive" className="mb-4">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Pelanggaran terdeteksi! Jangan keluar dari fullscreen atau berganti tab.
              Total Pelanggaran: {violations}
            </AlertDescription>
          </Alert>
        )}

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-4">
          {/* Left Column - Question */}
          <div className="lg:col-span-2">
            <CBTQuestion
              soal={currentSoal}
              jawaban={jawaban}
              onSelectJawaban={handleSelectJawaban}
              isRagu={ragu?.[currentSoal?.id]}
            />

            {/* Actions */}
            <div className="mt-4 flex gap-2">
              <Button
                variant="outline"
                onClick={() => toggleRagu(currentSoal?.id)}
                className="bg-white"
              >
                <Flag className="w-4 h-4 mr-2" />
                {ragu?.[currentSoal?.id] ? 'Hapus Ragu' : 'Tandai Ragu'}
              </Button>
              <Button
                variant="destructive"
                onClick={() => setIsSubmitDialogOpen(true)}
                className="ml-auto"
              >
                <Send className="w-4 h-4 mr-2" />
                Selesai & Submit
              </Button>
            </div>
          </div>

          {/* Right Column - Navigation & Summary */}
          <div className="space-y-4">
            <CBTSummary totalSoal={totalSoal} jawaban={jawaban} ragu={ragu} />
            <CBTNavigation
              totalSoal={totalSoal}
              currentIndex={currentIndex}
              jawaban={jawaban}
              ragu={ragu}
              onNavigate={(index) => fetchSoal(index + 1)}
              onPrevious={() => fetchSoal(currentIndex)}
              onNext={() => fetchSoal(currentIndex + 2)}
            />
          </div>
        </div>
      </div>

      {/* Submit Confirmation */}
      <ConfirmDialog
        open={isSubmitDialogOpen}
        onOpenChange={setIsSubmitDialogOpen}
        title="Submit Tryout?"
        description={`Anda telah menjawab ${
          Object.keys(jawaban || {}).length
        } dari ${totalSoal} soal. Pastikan semua jawaban sudah benar sebelum submit.`}
        confirmText="Submit"
        onConfirm={handleSubmit}
      />
    </div>
  );
};

export default CBTPage;