import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { authService } from '@/api/services/authService';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,

      // Set user and token
      setAuth: (user, token) => {
        set({ 
          user, 
          token, 
          isAuthenticated: true 
        });
      },

      // Clear auth
      clearAuth: () => {
        set({ 
          user: null, 
          token: null, 
          isAuthenticated: false 
        });
      },

      // Login
      login: async (credentials) => {
        set({ isLoading: true });
        try {
          const response = await authService.login(credentials);
          if (response.success) {
            set({ 
              user: response.data.user, 
              token: response.data.token,
              isAuthenticated: true,
              isLoading: false
            });
            return response;
          }
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },

      // Logout
      logout: async () => {
        try {
          await authService.logout();
        } finally {
          get().clearAuth();
        }
      },

      // Check if user has role
      hasRole: (roleName) => {
        const user = get().user;
        return user?.role?.name === roleName;
      },

      // Get role name
      getRoleName: () => {
        return get().user?.role?.name || null;
      },

      // Initialize auth from storage
      initAuth: () => {
        const token = authService.getStoredToken();
        const user = authService.getStoredUser();
        
        if (token && user) {
          set({ 
            user, 
            token, 
            isAuthenticated: true 
          });
        }
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ 
        user: state.user, 
        token: state.token,
        isAuthenticated: state.isAuthenticated
      }),
    }
  )
);