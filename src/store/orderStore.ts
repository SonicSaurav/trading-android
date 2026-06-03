import { create } from 'zustand';
import type { Order } from '@/types';
import api, { endpoints } from '@/api/client';
import { useAuthStore } from './authStore';
import { usePositionStore } from './positionStore';

interface OrderState {
  orders: Order[];
  isLoading: boolean;
  fetchOrders: (market?: 'india', status?: string) => Promise<void>;
  placeOrder: (orderData: Record<string, unknown>) => Promise<Order | null>;
  cancelOrder: (orderId: number) => Promise<void>;
}

export const useOrderStore = create<OrderState>()((set) => ({
  orders: [],
  isLoading: false,

  fetchOrders: async (market = 'india', status?: string) => {
    set({ isLoading: true });
    try {
      const params = new URLSearchParams({ market });
      if (status) params.append('status_filter', status);
      const { data } = await api.get<Order[]>(`${endpoints.orders.list}?${params}`);
      set({ orders: data });
    } finally {
      set({ isLoading: false });
    }
  },

  placeOrder: async (orderData) => {
    try {
      const { data } = await api.post<Order>(endpoints.orders.create, orderData);
      set((state) => ({ orders: [data, ...state.orders] }));
      const market = data.market === 'india' ? 'india' : undefined;
      await Promise.all([
        useAuthStore.getState().fetchMe(),
        usePositionStore.getState().fetchPositions(market),
        usePositionStore.getState().fetchSummary(market),
      ]);
      return data;
    } catch (error: unknown) {
      const err = error as { response?: { data?: { detail?: string } } };
      console.error(err.response?.data?.detail || 'Order failed');
      return null;
    }
  },

  cancelOrder: async (orderId) => {
    await api.delete(endpoints.orders.cancel(orderId));
    set((state) => ({
      orders: state.orders.map((o) =>
        o.id === orderId ? { ...o, status: 'cancelled' } : o
      ),
    }));
  },
}));
