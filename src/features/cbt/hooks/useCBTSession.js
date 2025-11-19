import { useState, useEffect, useCallback } from 'react';
import { useMutation } from '@tanstack/react-query';
import { siswaService } from '@/api/services/siswaService';
import { useCBTStore } from '@/store/cbtStore';
import { toast } from '@/hooks/use-toast';

export const useCBTSession = (sessionId) => {
  const {
    setSession,
    setCurrentSoal,
    setJawaban,
    jawaban,
    violations,
    recordViolation,
    setSubmitting,
  } = useCBTStore();

  const [isLoading, setIsLoading] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Fetch soal
  const fetchSoal = useCallback(
    async (nomorSoal) => {
      setIsLoading(true);
      try {
        const response = await siswaService.getSoal(sessionId, nomorSoal);
        if (response.success) {
          setCurrentSoal(response.data.soal, nomorSoal - 1);
          setCurrentIndex(nomorSoal - 1);
        }
      } catch (error) {
        toast({
          title: 'Gagal memuat soal',
          description: error.message,
          variant: 'destructive',
        });
      } finally {
        setIsLoading(false);
      }
    },
    [sessionId, setCurrentSoal]
  );

  // Submit jawaban (auto-save)
  const submitJawabanMutation = useMutation({
    mutationFn: siswaService.submitJawaban,
    onSuccess: () => {
      // Silent success - auto save tidak perlu notifikasi
    },
    onError: (error) => {
      console.error('Auto-save gagal:', error);
    },
  });

  // Handle pilih jawaban
  const handleSelectJawaban = useCallback(
    (soalId, jawaban, isRagu = false) => {
      setJawaban(soalId, jawaban);

      // Auto-save ke backend
      submitJawabanMutation.mutate({
        session_id: sessionId,
        soal_id: soalId,
        jawaban: jawaban,
        is_ragu: isRagu,
      });
    },
    [sessionId, setJawaban, submitJawabanMutation]
  );

  // Record violation
  const handleViolation = useCallback(async () => {
    recordViolation();
    try {
      await siswaService.recordViolation(sessionId);
    } catch (error) {
      console.error('Gagal mencatat pelanggaran:', error);
    }
  }, [sessionId, recordViolation]);

  return {
    isLoading,
    currentIndex,
    fetchSoal,
    handleSelectJawaban,
    handleViolation,
    submitJawabanMutation,
  };
};