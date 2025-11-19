import apiClient from '../axios';
import { API_ENDPOINTS } from '../endpoints';

export const pembuatSoalService = {
  // Paket Soal
  getPaketSoal: async (params) => {
    return await apiClient.get(API_ENDPOINTS.PEMBUAT_SOAL.PAKET_SOAL, { params });
  },

  getPaketSoalDetail: async (id) => {
    return await apiClient.get(API_ENDPOINTS.PEMBUAT_SOAL.PAKET_SOAL_DETAIL(id));
  },

  createPaketSoal: async (data) => {
    return await apiClient.post(API_ENDPOINTS.PEMBUAT_SOAL.PAKET_SOAL, data);
  },

  updatePaketSoal: async (id, data) => {
    return await apiClient.put(API_ENDPOINTS.PEMBUAT_SOAL.PAKET_SOAL_DETAIL(id), data);
  },

  deletePaketSoal: async (id) => {
    return await apiClient.delete(API_ENDPOINTS.PEMBUAT_SOAL.PAKET_SOAL_DETAIL(id));
  },

  publishPaketSoal: async (id) => {
    return await apiClient.post(API_ENDPOINTS.PEMBUAT_SOAL.PAKET_SOAL_PUBLISH(id));
  },

  archivePaketSoal: async (id) => {
    return await apiClient.post(API_ENDPOINTS.PEMBUAT_SOAL.PAKET_SOAL_ARCHIVE(id));
  },

  // Soal
  getSoalByPaket: async (paketId) => {
    return await apiClient.get(API_ENDPOINTS.PEMBUAT_SOAL.SOAL_BY_PAKET(paketId));
  },

  getSoalDetail: async (id) => {
    return await apiClient.get(API_ENDPOINTS.PEMBUAT_SOAL.SOAL_DETAIL(id));
  },

  createSoal: async (data) => {
    return await apiClient.post(API_ENDPOINTS.PEMBUAT_SOAL.SOAL, data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },

  updateSoal: async (id, data) => {
    return await apiClient.post(API_ENDPOINTS.PEMBUAT_SOAL.SOAL_DETAIL(id), data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },

  deleteSoal: async (id) => {
    return await apiClient.delete(API_ENDPOINTS.PEMBUAT_SOAL.SOAL_DETAIL(id));
  },

  duplicateSoal: async (id) => {
    return await apiClient.post(API_ENDPOINTS.PEMBUAT_SOAL.SOAL_DUPLICATE(id));
  },

  // Opsi Jawaban
  createOpsiJawaban: async (data) => {
    return await apiClient.post(API_ENDPOINTS.PEMBUAT_SOAL.OPSI_JAWABAN, data);
  },

  updateOpsiJawaban: async (id, data) => {
    return await apiClient.post(API_ENDPOINTS.PEMBUAT_SOAL.OPSI_JAWABAN_DETAIL(id), data);
  },

  deleteOpsiJawaban: async (id) => {
    return await apiClient.delete(API_ENDPOINTS.PEMBUAT_SOAL.OPSI_JAWABAN_DETAIL(id));
  },

  // Pengaduan
  getPengaduan: async (params) => {
    return await apiClient.get(API_ENDPOINTS.PEMBUAT_SOAL.PENGADUAN, { params });
  },

  getPengaduanDetail: async (id) => {
    return await apiClient.get(API_ENDPOINTS.PEMBUAT_SOAL.PENGADUAN_DETAIL(id));
  },

  getPengaduanPending: async () => {
    return await apiClient.get(API_ENDPOINTS.PEMBUAT_SOAL.PENGADUAN_PENDING);
  },

  tanggapiPengaduan: async (id, data) => {
    return await apiClient.post(API_ENDPOINTS.PEMBUAT_SOAL.PENGADUAN_TANGGAPI(id), data);
  },

  getStatistikPengaduan: async () => {
    return await apiClient.get(API_ENDPOINTS.PEMBUAT_SOAL.PENGADUAN_STATISTIK);
  },
};