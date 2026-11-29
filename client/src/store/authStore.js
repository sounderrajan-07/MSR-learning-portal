import { create } from 'zustand';
import { api } from '../services/api';

export const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,

  fetchMe: async () => {
    const token = localStorage.getItem('msr_access_token');
    if (!token) {
      set({ user: null, isAuthenticated: false, isLoading: false });
      return null;
    }
    try {
      const { data } = await api.get('/auth/me');
      set({ user: data.data.user, isAuthenticated: true, isLoading: false });
      return data.data.user;
    } catch {
      localStorage.removeItem('msr_access_token');
      set({ user: null, isAuthenticated: false, isLoading: false });
      return null;
    }
  },

  login: async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    localStorage.setItem('msr_access_token', data.data.accessToken);
    set({ user: data.data.user, isAuthenticated: true, isLoading: false });
    return data.data.user;
  },

  logout: async () => {
    try {
      await api.post('/auth/logout');
    } finally {
      localStorage.removeItem('msr_access_token');
      set({ user: null, isAuthenticated: false, isLoading: false });
    }
  },
}));
