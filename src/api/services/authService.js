import apiClient from '../axios';
import { API_ENDPOINTS } from '../endpoints';

export const authService = {
  // Login
  login: async (credentials) => {
    const response = await apiClient.post(API_ENDPOINTS.AUTH.LOGIN, credentials);
    if (response.success && response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response;
  },

  // Register
  register: async (data) => {
    return await apiClient.post(API_ENDPOINTS.AUTH.REGISTER, data);
  },

  // Logout
  logout: async () => {
    try {
      await apiClient.post(API_ENDPOINTS.AUTH.LOGOUT);
    } finally {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  },

  // Get current user
  me: async () => {
    return await apiClient.get(API_ENDPOINTS.AUTH.ME);
  },

  // Refresh token
  refresh: async () => {
    const response = await apiClient.post(API_ENDPOINTS.AUTH.REFRESH);
    if (response.success && response.data.token) {
      localStorage.setItem('token', response.data.token);
    }
    return response;
  },

  // Get stored user
  getStoredUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  // Get stored token
  getStoredToken: () => {
    return localStorage.getItem('token');
  },

  // Check if authenticated
  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  },
};