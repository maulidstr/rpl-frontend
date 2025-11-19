export const API_ENDPOINTS = {
  // Auth
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    ME: '/auth/me',
    REFRESH: '/auth/refresh',
  },

  // Public
  PUBLIC: {
    PROGRAMS: '/public/programs',
    PROGRAMS_FEATURED: '/public/programs/featured',
    PROGRAM_DETAIL: (slug) => `/public/programs/${slug}`,
    TESTIMONIALS: '/public/testimoni',
    TESTIMONIALS_FEATURED: '/public/testimoni/featured',
    FAQ: '/public/faq',
    FAQ_POPULAR: '/public/faq/popular',
    FAQ_SEARCH: '/public/faq/search',
  },

  // Admin Manajemen
  ADMIN: {
    DASHBOARD: '/admin/dashboard',
    
    PAKET_TRYOUT: '/admin/paket-tryout',
    PAKET_TRYOUT_DETAIL: (id) => `/admin/paket-tryout/${id}`,
    PAKET_TRYOUT_STATISTIK: '/admin/paket-tryout/statistik',
    PAKET_TRYOUT_ASSIGN: '/admin/paket-tryout/assign',
    PAKET_TRYOUT_REVOKE: (id) => `/admin/paket-tryout/revoke/${id}`,
    
    MATERI: '/admin/materi',
    MATERI_DETAIL: (id) => `/admin/materi/${id}`,
    MATERI_ASSIGN: '/admin/materi/assign',
    MATERI_REVOKE: (id) => `/admin/materi/revoke/${id}`,
    
    JADWAL_KELAS: '/admin/jadwal/kelas',
    JADWAL_KELAS_DETAIL: (id) => `/admin/jadwal/kelas/${id}`,
    JADWAL_TRYOUT: '/admin/jadwal/tryout',
    JADWAL_TRYOUT_DETAIL: (id) => `/admin/jadwal/tryout/${id}`,
    
    SISWA: '/admin/siswa',
    SISWA_DETAIL: (id) => `/admin/siswa/${id}`,
    SISWA_STATISTIK: (id) => `/admin/siswa/${id}/statistik`,
    
    PEMBIMBING: '/admin/pembimbing',
    PEMBIMBING_DETAIL: (id) => `/admin/pembimbing/${id}`,
    
    FEEDBACK: '/admin/feedback',
    FEEDBACK_DETAIL: (id) => `/admin/feedback/${id}`,
    FEEDBACK_BY_SISWA: (siswaId) => `/admin/feedback/siswa/${siswaId}`,
  },

  // Pembuat Soal
  PEMBUAT_SOAL: {
    PAKET_SOAL: '/pembuat-soal/paket-soal',
    PAKET_SOAL_DETAIL: (id) => `/pembuat-soal/paket-soal/${id}`,
    PAKET_SOAL_PUBLISH: (id) => `/pembuat-soal/paket-soal/${id}/publish`,
    PAKET_SOAL_ARCHIVE: (id) => `/pembuat-soal/paket-soal/${id}/archive`,
    
    SOAL: '/pembuat-soal/soal',
    SOAL_BY_PAKET: (paketId) => `/pembuat-soal/soal/paket/${paketId}`,
    SOAL_DETAIL: (id) => `/pembuat-soal/soal/${id}`,
    SOAL_DUPLICATE: (id) => `/pembuat-soal/soal/${id}/duplicate`,
    
    OPSI_JAWABAN: '/pembuat-soal/opsi-jawaban',
    OPSI_JAWABAN_DETAIL: (id) => `/pembuat-soal/opsi-jawaban/${id}`,
    
    PENGADUAN: '/pembuat-soal/pengaduan',
    PENGADUAN_DETAIL: (id) => `/pembuat-soal/pengaduan/${id}`,
    PENGADUAN_PENDING: '/pembuat-soal/pengaduan/pending',
    PENGADUAN_STATISTIK: '/pembuat-soal/pengaduan/statistik',
    PENGADUAN_TANGGAPI: (id) => `/pembuat-soal/pengaduan/${id}/tanggapi`,
  },

  // Siswa
  SISWA: {
    DASHBOARD: '/siswa/dashboard',
    
    MATERI: '/siswa/materi',
    MATERI_DETAIL: (id) => `/siswa/materi/${id}`,
    MATERI_UPDATE_PROGRESS: (id) => `/siswa/materi/${id}/progress`,
    MATERI_STATISTIK: '/siswa/materi/statistik',
    
    TRYOUT: '/siswa/tryout',
    TRYOUT_MULAI: (paketSoalId) => `/siswa/tryout/${paketSoalId}/mulai`,
    TRYOUT_GET_SOAL: (sessionId) => `/siswa/tryout/session/${sessionId}/soal`,
    TRYOUT_SUBMIT_JAWABAN: '/siswa/tryout/jawaban',
    TRYOUT_SUBMIT: '/siswa/tryout/submit',
    TRYOUT_VIOLATION: '/siswa/tryout/violation',
    TRYOUT_HASIL: (id) => `/siswa/tryout/hasil/${id}`,
    TRYOUT_REVIEW: (sessionId) => `/siswa/tryout/review/${sessionId}`,
    TRYOUT_RIWAYAT: '/siswa/tryout/riwayat',
    
    PENGADUAN: '/siswa/pengaduan',
    PENGADUAN_DETAIL: (id) => `/siswa/pengaduan/${id}`,
    
    PROFIL: '/siswa/profil',
    PROFIL_CHANGE_PASSWORD: '/siswa/profil/change-password',
  },
};