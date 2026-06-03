import { create } from 'zustand';
import type { Position, PortfolioSummary } from '@/types';
import api, { endpoints } from '@/api/client';
import { useAuthStore } from './authStore';

interface PositionState {
  positions: Position[];
  summary: PortfolioSummary | null;
  isLoading: boolean;
  fetchPositions: (market?: 'india', isOpen?: boolean) => Promise<void>;
  fetchSummary: (market?: 'india') => Promise<void>;
  squareOff: (positionId?: number, market?: 'india') => Promise<void>;
}

export const usePositionStore = create<PositionState>()((set, get) => ({
  positions: [],
  summary: null,
  isLoading: false,

  fetchPositions: async (market = 'india', isOpen = true) => {
    set({ isLoading: true });
    try {
      const { data } = await api.get<Position[]>(`${endpoints.positions.list}?market=${market}&is_open=${isOpen}`);
      set({ positions: data });
    } finally {
      set({ isLoading: false });
    }
  },

  fetchSummary: async (market = 'india') => {
    try {
      const { data } = await api.get<PortfolioSummary>(`${endpoints.portfolio.summary}?market=${market}`);
      set({ summary: data });
    } catch {
      // silently fail
    }
  },

  squareOff: async (positionId, market = 'india') => {
    set({ isLoading: true });
    try {
      if (positionId) {
        await api.post(endpoints.positions.squareOff, { position_id: positionId });
      } else {
        await api.post(endpoints.positions.squareOff, { square_off_all: true, market });
      }
      await get().fetchPositions(market);
      await get().fetchSummary(market);
      await useAuthStore.getState().fetchMe();
    } finally {
      set({ isLoading: false });
    }
  },
}));
