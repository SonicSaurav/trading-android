import { useEffect, useRef, useCallback } from 'react';
import { useMarketStore } from '@/store/marketStore';
import type { QuoteData } from '@/types';

const WS_BASE = 'ws://localhost:8000/api/market/ws';
type Market = 'india';

type Subscription = {
  exchangeSegment: string;
  market: Market;
  tokens: Set<string>;
};

export function useWebSocket(userId: number | null) {
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const pendingConnectTimeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const connectRef = useRef<() => void>(() => undefined);
  const subscriptionsRef = useRef<Map<string, Subscription>>(new Map());
  const { updateQuote, setWsConnected } = useMarketStore.getState();

  const sendSubscription = useCallback((ws: WebSocket, subscription: Subscription, type: 'subscribe' | 'unsubscribe', tokens = Array.from(subscription.tokens)) => {
    if (tokens.length === 0) return;
    ws.send(JSON.stringify({
      type,
      instrument_tokens: tokens,
      exchange_segment: subscription.exchangeSegment,
      market: subscription.market,
    }));
  }, []);

  const replaySubscriptions = useCallback((ws: WebSocket) => {
    for (const subscription of subscriptionsRef.current.values()) {
      sendSubscription(ws, subscription, 'subscribe');
    }
  }, [sendSubscription]);

  const connect = useCallback(() => {
    if (!userId) return;
    if (wsRef.current?.readyState === WebSocket.OPEN || wsRef.current?.readyState === WebSocket.CONNECTING) return;
    if (pendingConnectTimeout.current) return;

    pendingConnectTimeout.current = setTimeout(() => {
      pendingConnectTimeout.current = undefined;
      if (!userId || subscriptionsRef.current.size === 0) return;
      if (wsRef.current?.readyState === WebSocket.OPEN || wsRef.current?.readyState === WebSocket.CONNECTING) return;

      const ws = new WebSocket(`${WS_BASE}/${userId}`);
      wsRef.current = ws;

      ws.onopen = () => {
        if (wsRef.current !== ws) return;
        setWsConnected(true);
        replaySubscriptions(ws);
        console.log('WebSocket connected');
      };

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          if (data.type === 'market_data' && data.data) {
            const quoteData: QuoteData = data.data;
            const key = `${data.data.exchange_segment}|${data.data.instrument_token}`;
            updateQuote(key, quoteData);
          }
          if (data.type === 'index_data' && data.data) {
            const idx = data.data;
            useMarketStore.getState().updateIndex(idx.name, idx);
          }
        } catch (e) {
          console.error('WebSocket message parse error:', e);
        }
      };

      ws.onclose = () => {
        if (wsRef.current !== ws) return;
        setWsConnected(false);
        wsRef.current = null;
        if (subscriptionsRef.current.size === 0) return;
        console.log('WebSocket disconnected, reconnecting...');
        reconnectTimeout.current = setTimeout(() => connectRef.current(), 3000);
      };

      ws.onerror = () => {
        if (wsRef.current !== ws) return;
        ws.close();
      };
    }, 0);
  }, [userId, updateQuote, setWsConnected, replaySubscriptions]);

  useEffect(() => {
    connectRef.current = connect;
  }, [connect]);

  const subscribe = useCallback((instrumentTokens: string[], exchangeSegment: string = 'nse_cm', market: Market = 'india') => {
    if (instrumentTokens.length === 0) return;

    const key = `${market}|${exchangeSegment}`;
    const existing = subscriptionsRef.current.get(key);
    const subscription = existing || { exchangeSegment, market, tokens: new Set<string>() };
    const newTokens = instrumentTokens.filter((token) => !subscription.tokens.has(token));
    for (const token of instrumentTokens) subscription.tokens.add(token);
    subscriptionsRef.current.set(key, subscription);

    if (wsRef.current?.readyState === WebSocket.OPEN) {
      sendSubscription(wsRef.current, subscription, 'subscribe', newTokens);
    } else {
      connectRef.current();
    }
  }, [sendSubscription]);

  const unsubscribe = useCallback((instrumentTokens: string[], exchangeSegment: string = 'nse_cm', market: Market = 'india') => {
    const key = `${market}|${exchangeSegment}`;
    const subscription = subscriptionsRef.current.get(key);
    if (subscription) {
      for (const token of instrumentTokens) subscription.tokens.delete(token);
      if (subscription.tokens.size === 0) subscriptionsRef.current.delete(key);
    }

    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({
        type: 'unsubscribe',
        instrument_tokens: instrumentTokens,
        exchange_segment: exchangeSegment,
        market,
      }));
    }
  }, []);

  const subscribeIndex = useCallback((indexNames: string[]) => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({
        type: 'subscribe_index',
        index_names: indexNames,
      }));
    }
  }, []);

  useEffect(() => {
    return () => {
      if (reconnectTimeout.current) clearTimeout(reconnectTimeout.current);
      if (pendingConnectTimeout.current) clearTimeout(pendingConnectTimeout.current);
      pendingConnectTimeout.current = undefined;
      const ws = wsRef.current;
      wsRef.current = null;
      ws?.close();
      setWsConnected(false);
    };
  }, [setWsConnected]);

  return { subscribe, unsubscribe, subscribeIndex };
}
