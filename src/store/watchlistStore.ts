import { create } from 'zustand';
import type { WatchlistItem, WatchlistList } from '@/types';
import api, { endpoints } from '@/api/client';

interface WatchlistState {
  items: WatchlistItem[];
  lists: WatchlistList[];
  activeListId: number | null;
  isLoading: boolean;
  fetchLists: (market?: 'india') => Promise<void>;
  setActiveList: (id: number, market?: 'india') => Promise<void>;
  fetchWatchlist: (market?: 'india', watchlistId?: number | null) => Promise<void>;
  addItem: (exchangeSegment: string, instrumentToken: string, tradingSymbol: string, market?: 'india') => Promise<void>;
  removeItem: (id: number) => Promise<void>;
}

export const useWatchlistStore = create<WatchlistState>()((set, get) => ({
  items: [],
  lists: [],
  activeListId: null,
  isLoading: false,

  fetchLists: async (market = 'india') => {
    const { data } = await api.get<WatchlistList[]>(`${endpoints.watchlist.lists}?market=${market}`);
    const current = get().activeListId;
    const active = data.find((list: WatchlistList) => list.id === current) || data[0] || null;
    set({ lists: data, activeListId: active?.id || null });
  },

  setActiveList: async (id, market = 'india') => {
    set({ activeListId: id });
    await get().fetchWatchlist(market, id);
  },

  fetchWatchlist: async (market = 'india', watchlistId) => {
    set({ isLoading: true });
    try {
      const selectedId = watchlistId !== undefined ? watchlistId : get().activeListId;
      const params = new URLSearchParams({ market });
      if (selectedId) params.append('watchlist_id', String(selectedId));
      const { data } = await api.get<WatchlistItem[]>(`${endpoints.watchlist.list}?${params}`);
      set({ items: data });
    } finally {
      set({ isLoading: false });
    }
  },

  addItem: async (exchangeSegment, instrumentToken, tradingSymbol, market = 'india') => {
    const params = new URLSearchParams({
      exchange_segment: exchangeSegment,
      instrument_token: instrumentToken,
      trading_symbol: tradingSymbol,
      market,
    });
    if (get().activeListId) params.append('watchlist_id', String(get().activeListId));
    await api.post(`${endpoints.watchlist.add}?${params}`);
    await Promise.all([get().fetchWatchlist(market), get().fetchLists(market)]);
  },

  removeItem: async (id) => {
    await api.delete(endpoints.watchlist.remove(id));
    set((state) => ({ items: state.items.filter((i) => i.id !== id) }));
    await get().fetchLists('india');
  },
}));
