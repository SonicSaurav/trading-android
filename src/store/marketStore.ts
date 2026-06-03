import { create } from 'zustand';
import type { QuoteData, IndexQuote } from '@/types';

interface MarketState {
  market: 'india';
  quotes: Record<string, QuoteData>;
  indices: Record<string, IndexQuote>;
  wsConnected: boolean;
  subscribedTokens: string[];
  setMarket: (market: 'india') => void;
  updateQuote: (key: string, data: QuoteData) => void;
  updateIndex: (name: string, data: IndexQuote) => void;
  setWsConnected: (connected: boolean) => void;
  getQuote: (key: string) => QuoteData | undefined;
}

export const useMarketStore = create<MarketState>()((set, get) => ({
  market: 'india',
  quotes: {},
  indices: {},
  wsConnected: false,
  subscribedTokens: [],

  setMarket: (market) => {
    set({ market, quotes: {} });
  },

  updateQuote: (key, data) => {
    set((state) => ({
      quotes: { ...state.quotes, [key]: { ...state.quotes[key], ...data } },
    }));
  },

  updateIndex: (name, data) => {
    set((state) => ({
      indices: { ...state.indices, [name]: data },
    }));
  },

  setWsConnected: (connected) => set({ wsConnected: connected }),

  getQuote: (key) => get().quotes[key],
}));
