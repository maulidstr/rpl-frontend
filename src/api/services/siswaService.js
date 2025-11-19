import apiClient from '../axios';
import { API_ENDPOINTS } from '../endpoints';

export const siswaService = {
  // Dashboard
  getDashboard: async () => {
    return await apiClient.get(API_ENDPOINTS.SISWA.DASHBOARD);
  },

  // Materi
  getMateri: async () => {
    return await apiClient.get(API_ENDPOINTS.SISWA.MATERI);
  },

  getMateriDetail: async (id) => {
    return await apiClient.get(API_ENDPOINTS.SISWA.MATERI_DETAIL(id));
  },

  updateProgressMateri: async (id, data) => {
    return await apiClient.put(API_ENDPOINTS.SISWA.MATERI_UPDATE_PROGRESS(id), data);
  },

  getMateriStatistik: async () => {
    return await apiClient.get(API_ENDPOINTS.SISWA.MATERI_STATISTIK);
  },

  // Tryout
  getTryout: async () => {
    return await apiClient.get(API_ENDPOINTS.SISWA.TRYOUT);
  },

  mulaiTryout: async (paketSoalId) => {
    return await apiClient.post(API_ENDPOINTS.SISWA.TRYOUT_MULAI(paketSoalId));
  },

  getSoal: async (sessionId, nomorSoal) => {
    const params = nomorSoal ? { nomor_soal: nomorSoal } : {};
    return await apiClient.get(API_ENDPOINTS.SISWA.TRYOUT_GET_SOAL(sessionId), { params });
  },

  submitJawaban: async (data) => {
    return await apiClient.post(API_ENDPOINTS.SISWA.TRYOUT_SUBMIT_JAWABAN, data);
  },

  submitTryout: async (data) => {
    return await apiClient.post(API_ENDPOINTS.SISWA.TRYOUT_SUBMIT, data);
  },

  recordViolation: async (sessionId) => {
    return await apiClient.post(API_ENDPOINTS.SISWA.TRYOUT_VIOLATION, { session_id: sessionId });
  },

  getHasilTryout: async (id) => {
    return await apiClient.get(API_ENDPOINTS.SISWA.TRYOUT_HASIL(id));
  },

  getReviewTryout: async (sessionId) => {
    return await apiClient.get(API_ENDPOINTS.SISWA.TRYOUT_REVIEW(sessionId));
  },

  getRiwayatTryout: async () => {
    return await apiClient.get(API_ENDPOINTS.SISWA.TRYOUT_RIWAYAT);
  },

  // Pengaduan
  getPengaduan: async () => {
    return await apiClient.get(API_ENDPOINTS.SISWA.PENGADUAN);
  },

  createPengaduan: async (data) => {
    return await apiClient.post(API_ENDPOINTS.SISWA.PENGADUAN, data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },

  // Profil
  getProfil: async () => {
    return await apiClient.get(API_ENDPOINTS.SISWA.PROFIL);
  },

  updateProfil: async (data) => {
    return await apiClient.post(API_ENDPOINTS.SISWA.PROFIL, data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },

  changePassword: async (data) => {
    return await apiClient.post(API_ENDPOINTS.SISWA.PROFIL_CHANGE_PASSWORD, data);
  },
};