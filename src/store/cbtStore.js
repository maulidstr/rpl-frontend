import { create } from 'zustand';

export const useCBTStore = create((set, get) => ({
  // Session data
  session: null,
  sessionId: null,
  paketSoal: null,
  
  // Soal data
  soalList: [],
  currentSoalIndex: 0,
  currentSoal: null,
  
  // Jawaban data
  jawaban: {},
  ragu: {},
  
  // Timer
  waktuMulai: null,
  durasiMenit: 0,
  sisaWaktu: 0,
  
  // Status
  isFullscreen: false,
  violations: 0,
  isSubmitting: false,

  // Set session
  setSession: (session) => {
    set({ 
      session,
      sessionId: session.session_id,
      paketSoal: session.paket_soal,
      waktuMulai: new Date(session.waktu_mulai),
      durasiMenit: session.paket_soal.durasi_menit,
      sisaWaktu: session.sisa_waktu_detik || session.paket_soal.durasi_menit * 60,
    });
  },

  // Set soal list
  setSoalList: (soalList) => {
    set({ soalList });
  },

  // Set current soal
  setCurrentSoal: (soal, index) => {
    set({ 
      currentSoal: soal,
      currentSoalIndex: index
    });
  },

  // Navigate soal
  nextSoal: () => {
    const { currentSoalIndex, soalList } = get();
    if (currentSoalIndex < soalList.length - 1) {
      set({ currentSoalIndex: currentSoalIndex + 1 });
    }
  },

  prevSoal: () => {
    const { currentSoalIndex } = get();
    if (currentSoalIndex > 0) {
      set({ currentSoalIndex: currentSoalIndex - 1 });
    }
  },

  goToSoal: (index) => {
    set({ currentSoalIndex: index });
  },

  // Save jawaban
  setJawaban: (soalId, jawaban) => {
    set((state) => ({
      jawaban: {
        ...state.jawaban,
        [soalId]: jawaban
      }
    }));
  },

  // Toggle ragu
  toggleRagu: (soalId) => {
    set((state) => ({
      ragu: {
        ...state.ragu,
        [soalId]: !state.ragu[soalId]
      }
    }));
  },

  // Update sisa waktu
  updateSisaWaktu: (sisaWaktu) => {
    set({ sisaWaktu });
  },

  // Fullscreen
  setFullscreen: (isFullscreen) => {
    set({ isFullscreen });
  },

  // Record violation
  recordViolation: () => {
    set((state) => ({ 
      violations: state.violations + 1 
    }));
  },

  // Set submitting
  setSubmitting: (isSubmitting) => {
    set({ isSubmitting });
  },

  // Get progress
  getProgress: () => {
    const { soalList, jawaban } = get();
    const totalSoal = soalList.length;
    const terjawab = Object.keys(jawaban).filter(key => jawaban[key] !== null).length;
    return {
      total: totalSoal,
      terjawab,
      belum: totalSoal - terjawab,
      percentage: totalSoal > 0 ? Math.round((terjawab / totalSoal) * 100) : 0
    };
  },

  // Reset store
  reset: () => {
    set({
      session: null,
      sessionId: null,
      paketSoal: null,
      soalList: [],
      currentSoalIndex: 0,
      currentSoal: null,
      jawaban: {},
      ragu: {},
      waktuMulai: null,
      durasiMenit: 0,
      sisaWaktu: 0,
      isFullscreen: false,
      violations: 0,
      isSubmitting: false,
    });
  },
}));