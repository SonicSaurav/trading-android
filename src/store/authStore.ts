import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { persist } from 'zustand/middleware';
import type { User, Token } from '@/types';
import api, { endpoints } from '@/api/client';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (username: string, password: string) => Promise<void>;
  register: (username: string, email: string, password: string, preferred_market: string, virtual_capital_inr: number) => Promise<void>;
  logout: () => void;
  fetchMe: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (username: string, password: string) => {
        set({ isLoading: true });
        try {
          const formData = new URLSearchParams();
          formData.append('username', username);
          formData.append('password', password);
          const { data } = await api.post<Token>(endpoints.auth.login, formData, {
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          });
          await AsyncStorage.setItem('tradesim_token', data.access_token);
          set({ token: data.access_token, isAuthenticated: true });
          await get().fetchMe();
        } finally {
          set({ isLoading: false });
        }
      },

      register: async (username, email, password, preferred_market, virtual_capital_inr) => {
        set({ isLoading: true });
        try {
          await api.post(endpoints.auth.register, {
            username, email, password, preferred_market, virtual_capital_inr,
          });
          await get().login(username, password);
        } finally {
          set({ isLoading: false });
        }
      },

      logout: () => {
        AsyncStorage.removeItem('tradesim_token');
        set({ user: null, token: null, isAuthenticated: false });
      },

      fetchMe: async () => {
        try {
          const { data } = await api.get<User>(endpoints.auth.me);
          set({ user: data });
        } catch {
          get().logout();
        }
      },
    }),
    {
      name: 'tradesim-auth-storage',
      partialize: (state) => ({ token: state.token }),
      storage: {
        getItem: async (name) => {
          const value = await AsyncStorage.getItem(name);
          return value ? JSON.parse(value) : null;
        },
        setItem: async (name, value) => {
          await AsyncStorage.setItem(name, JSON.stringify(value));
        },
        removeItem: async (name) => {
          await AsyncStorage.removeItem(name);
        },
      },
    }
  )
);
