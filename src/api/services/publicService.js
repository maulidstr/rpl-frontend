import apiClient from '../axios';
import { API_ENDPOINTS } from '../endpoints';

export const publicService = {
  // Programs
  getPrograms: async () => {
    return await apiClient.get(API_ENDPOINTS.PUBLIC.PROGRAMS);
  },

  getFeaturedPrograms: async () => {
    return await apiClient.get(API_ENDPOINTS.PUBLIC.PROGRAMS_FEATURED);
  },

  getProgramDetail: async (slug) => {
    return await apiClient.get(API_ENDPOINTS.PUBLIC.PROGRAM_DETAIL(slug));
  },

  // Testimonials
  getTestimonials: async () => {
    return await apiClient.get(API_ENDPOINTS.PUBLIC.TESTIMONIALS);
  },

  getFeaturedTestimonials: async () => {
    return await apiClient.get(API_ENDPOINTS.PUBLIC.TESTIMONIALS_FEATURED);
  },

  // FAQ
  getFAQ: async (kategori) => {
    const params = kategori ? { kategori } : {};
    return await apiClient.get(API_ENDPOINTS.PUBLIC.FAQ, { params });
  },

  getPopularFAQ: async () => {
    return await apiClient.get(API_ENDPOINTS.PUBLIC.FAQ_POPULAR);
  },

  searchFAQ: async (keyword) => {
    return await apiClient.get(API_ENDPOINTS.PUBLIC.FAQ_SEARCH, { 
      params: { keyword } 
    });
  },
};