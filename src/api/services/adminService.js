import apiClient from '../axios';
import { API_ENDPOINTS } from '../endpoints';

export const adminService = {
  // Dashboard
  getDashboard: async () => {
    return await apiClient.get(API_ENDPOINTS.ADMIN.DASHBOARD);
  },

  // Paket Tryout
  getPaketTryout: async (params) => {
    return await apiClient.get(API_ENDPOINTS.ADMIN.PAKET_TRYOUT, { params });
  },

  getPaketTryoutDetail: async (id) => {
    return await apiClient.get(API_ENDPOINTS.ADMIN.PAKET_TRYOUT_DETAIL(id));
  },

  createPaketTryout: async (data) => {
    return await apiClient.post(API_ENDPOINTS.ADMIN.PAKET_TRYOUT, data);
  },

  updatePaketTryout: async (id, data) => {
    return await apiClient.put(API_ENDPOINTS.ADMIN.PAKET_TRYOUT_DETAIL(id), data);
  },

  deletePaketTryout: async (id) => {
    return await apiClient.delete(API_ENDPOINTS.ADMIN.PAKET_TRYOUT_DETAIL(id));
  },

  assignPaketTryout: async (data) => {
    return await apiClient.post(API_ENDPOINTS.ADMIN.PAKET_TRYOUT_ASSIGN, data);
  },

  revokePaketTryout: async (paketSiswaId) => {
    return await apiClient.delete(API_ENDPOINTS.ADMIN.PAKET_TRYOUT_REVOKE(paketSiswaId));
  },

  // Materi
  getMateri: async (params) => {
    return await apiClient.get(API_ENDPOINTS.ADMIN.MATERI, { params });
  },

  getMateriDetail: async (id) => {
    return await apiClient.get(API_ENDPOINTS.ADMIN.MATERI_DETAIL(id));
  },

  createMateri: async (data) => {
    return await apiClient.post(API_ENDPOINTS.ADMIN.MATERI, data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },

  updateMateri: async (id, data) => {
    return await apiClient.post(API_ENDPOINTS.ADMIN.MATERI_DETAIL(id), data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },

  deleteMateri: async (id) => {
    return await apiClient.delete(API_ENDPOINTS.ADMIN.MATERI_DETAIL(id));
  },

  assignMateri: async (data) => {
    return await apiClient.post(API_ENDPOINTS.ADMIN.MATERI_ASSIGN, data);
  },

  // Jadwal Kelas
  getJadwalKelas: async (params) => {
    return await apiClient.get(API_ENDPOINTS.ADMIN.JADWAL_KELAS, { params });
  },

  createJadwalKelas: async (data) => {
    return await apiClient.post(API_ENDPOINTS.ADMIN.JADWAL_KELAS, data);
  },

  updateJadwalKelas: async (id, data) => {
    return await apiClient.put(API_ENDPOINTS.ADMIN.JADWAL_KELAS_DETAIL(id), data);
  },

  deleteJadwalKelas: async (id) => {
    return await apiClient.delete(API_ENDPOINTS.ADMIN.JADWAL_KELAS_DETAIL(id));
  },

  // Jadwal Tryout
  getJadwalTryout: async (params) => {
    return await apiClient.get(API_ENDPOINTS.ADMIN.JADWAL_TRYOUT, { params });
  },

  createJadwalTryout: async (data) => {
    return await apiClient.post(API_ENDPOINTS.ADMIN.JADWAL_TRYOUT, data);
  },

  updateJadwalTryout: async (id, data) => {
    return await apiClient.put(API_ENDPOINTS.ADMIN.JADWAL_TRYOUT_DETAIL(id), data);
  },

  deleteJadwalTryout: async (id) => {
    return await apiClient.delete(API_ENDPOINTS.ADMIN.JADWAL_TRYOUT_DETAIL(id));
  },

  // Siswa
  getSiswa: async (params) => {
    return await apiClient.get(API_ENDPOINTS.ADMIN.SISWA, { params });
  },

  getSiswaDetail: async (id) => {
    return await apiClient.get(API_ENDPOINTS.ADMIN.SISWA_DETAIL(id));
  },

  createSiswa: async (data) => {
    return await apiClient.post(API_ENDPOINTS.ADMIN.SISWA, data);
  },

  updateSiswa: async (id, data) => {
    return await apiClient.put(API_ENDPOINTS.ADMIN.SISWA_DETAIL(id), data);
  },

  deleteSiswa: async (id) => {
    return await apiClient.delete(API_ENDPOINTS.ADMIN.SISWA_DETAIL(id));
  },

  getSiswaStatistik: async (id) => {
    return await apiClient.get(API_ENDPOINTS.ADMIN.SISWA_STATISTIK(id));
  },

  // Pembimbing
  getPembimbing: async (params) => {
    return await apiClient.get(API_ENDPOINTS.ADMIN.PEMBIMBING, { params });
  },

  createPembimbing: async (data) => {
    return await apiClient.post(API_ENDPOINTS.ADMIN.PEMBIMBING, data);
  },

  updatePembimbing: async (id, data) => {
    return await apiClient.put(API_ENDPOINTS.ADMIN.PEMBIMBING_DETAIL(id), data);
  },

  deletePembimbing: async (id) => {
    return await apiClient.delete(API_ENDPOINTS.ADMIN.PEMBIMBING_DETAIL(id));
  },

  // Feedback
  getFeedback: async (params) => {
    return await apiClient.get(API_ENDPOINTS.ADMIN.FEEDBACK, { params });
  },

  createFeedback: async (data) => {
    return await apiClient.post(API_ENDPOINTS.ADMIN.FEEDBACK, data);
  },

  updateFeedback: async (id, data) => {
    return await apiClient.put(API_ENDPOINTS.ADMIN.FEEDBACK_DETAIL(id), data);
  },

  deleteFeedback: async (id) => {
    return await apiClient.delete(API_ENDPOINTS.ADMIN.FEEDBACK_DETAIL(id));
  },
};