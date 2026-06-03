import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_BASE = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('tradesim_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const url = error.config?.url || '';
    const isAuthRequest = url.includes('/auth/token') || url.includes('/auth/register') || url.includes('/auth/kotak');
    if (error.response?.status === 401 && !isAuthRequest) {
      await AsyncStorage.removeItem('tradesim_token');
    }
    return Promise.reject(error);
  }
);

export default api;

export const endpoints = {
  auth: {
    register: '/auth/register',
    login: '/auth/token',
    me: '/auth/me',
    updateMe: '/auth/me',
  },
  orders: {
    list: '/orders/',
    create: '/orders/',
    margin: '/orders/margin',
    get: (id: number) => `/orders/${id}`,
    cancel: (id: number) => `/orders/${id}`,
    replace: (id: number) => `/orders/${id}/replace`,
  },
  positions: {
    list: '/positions/',
    pnl: '/positions/pnl',
    squareOff: '/positions/square-off',
  },
  market: {
    quotes: '/market/quotes',
    search: '/market/search',
    optionChain: '/market/option-chain',
    futuresChain: '/market/futures-chain',
    optionSymbols: '/market/option-symbols',
    expiries: '/market/expiries',
    candles: '/market/candles',
    marketStatus: '/market/market-status',
    indices: '/market/indices',
  },
  watchlist: {
    list: '/watchlist/',
    lists: '/watchlist/lists',
    add: '/watchlist/',
    remove: (id: number) => `/watchlist/${id}`,
    deleteList: (id: number) => `/watchlist/lists/${id}`,
  },
  portfolio: {
    summary: '/portfolio/summary',
    holdings: '/portfolio/holdings',
  },
  history: {
    candles: '/history/candles',
    seedStatus: '/history/seed-status',
  },
};
