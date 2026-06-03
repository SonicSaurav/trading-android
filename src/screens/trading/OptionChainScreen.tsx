import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import Colors from '../../constants/Colors';
import api, { endpoints } from '../../api/client';
import type { OptionChainResponse, OptionStrike } from '../../types';

export default function OptionChainScreen({ route, navigation }: any) {
  const symbol = route?.params?.symbol || 'BANKNIFTY';
  const [expiries, setExpiries] = useState<string[]>([]);
  const [selectedExpiry, setSelectedExpiry] = useState<string | null>(null);
  const [chainData, setChainData] = useState<OptionChainResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedStrike, setSelectedStrike] = useState<number | null>(null);

  const fetchExpiries = useCallback(async () => {
    try {
      const { data } = await api.get<string[]>(`${endpoints.market.expiries}?symbol=${symbol}`);
      setExpiries(data);
      if (data.length > 0 && !selectedExpiry) {
        setSelectedExpiry(data[0]);
      }
    } catch (e) {
      console.error('Expiries fetch error:', e);
    }
  }, [symbol, selectedExpiry]);

  const fetchChain = useCallback(async () => {
    if (!selectedExpiry) return;
    setIsLoading(true);
    setError(null);
    try {
      const { data } = await api.get<OptionChainResponse>(
        `${endpoints.market.optionChain}?symbol=${symbol}&expiry=${selectedExpiry}&exchange_segment=nse_fo&market=india`
      );
      setChainData(data);
      if (data.strikes?.length > 0 && !selectedStrike) {
        const atm = data.strikes.reduce((prev: OptionStrike, curr: OptionStrike) =>
          Math.abs(curr.strike_price - (data.underlying_ltp || 0)) < Math.abs(prev.strike_price - (data.underlying_ltp || 0))
            ? curr
            : prev,
          data.strikes[0]
        );
        setSelectedStrike(atm.strike_price);
      }
    } catch (e: any) {
      setError(e?.response?.data?.message || 'Failed to load option chain');
    } finally {
      setIsLoading(false);
    }
  }, [symbol, selectedExpiry, selectedStrike]);

  useEffect(() => {
    fetchExpiries();
  }, [fetchExpiries]);

  useEffect(() => {
    fetchChain();
  }, [selectedExpiry]);

  const underlyingLtp = chainData?.underlying_ltp || 0;
  const displaySymbol = symbol.toUpperCase();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.primary} />
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={{ fontSize: 22, color: Colors.white }}>❮</Text>
          </TouchableOpacity>
          <View style={{ alignItems: 'center', flex: 1 }}>
            <Text style={styles.headerTitle}>{displaySymbol}</Text>
            <Text style={styles.headerSub}>{underlyingLtp > 0 ? `${underlyingLtp.toLocaleString()}` : 'Loading...'}</Text>
          </View>
          <TouchableOpacity>
            <Text style={{ fontSize: 18 }}>🔍</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.expiryRow}
        >
          {expiries.map((exp) => (
            <TouchableOpacity
              key={exp}
              onPress={() => setSelectedExpiry(exp)}
              style={[
                styles.expiryTab,
                selectedExpiry === exp && styles.expiryTabActive,
              ]}
            >
              <Text
                style={[
                  styles.expiryTabText,
                  selectedExpiry === exp && styles.expiryTabActiveText,
                ]}
              >
                {exp}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {isLoading && (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={Colors.primary} />
        </View>
      )}

      {error && !isLoading && (
        <View style={styles.centered}>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity onPress={fetchChain} style={styles.retryBtn}>
            <Text style={styles.retryText}>Retry</Text>
          </TouchableOpacity>
        </View>
      )}

      {!isLoading && !error && chainData && (
        <ScrollView showsVerticalScrollIndicator={false}>
          <Text style={styles.strikeTitle}>
            Selected Strike: {selectedStrike ?? '—'}
          </Text>

          <View style={styles.chainHeader}>
            <View style={styles.headerCol}>
              <Text style={styles.headerColText}>CALL LTP</Text>
            </View>
            <View style={[styles.headerCol, { minWidth: 80 }]} />
            <View style={styles.headerCol}>
              <Text style={styles.headerColText}>PUT LTP</Text>
            </View>
          </View>

          {chainData.strikes.map((strike: OptionStrike) => {
            const pcr =
              strike.call_oi && strike.put_oi && strike.call_oi > 0
                ? (strike.put_oi / strike.call_oi).toFixed(2)
                : '—';
            return (
              <TouchableOpacity
                key={strike.strike_price}
                style={[
                  styles.chainRow,
                  strike.strike_price === selectedStrike && styles.chainRowActive,
                ]}
                onPress={() => setSelectedStrike(strike.strike_price)}
              >
                <View style={styles.sideCol}>
                  <Text style={styles.ltpText}>{strike.call_ltp?.toFixed(2) ?? '—'}</Text>
                  <Text style={[styles.changeText, { color: (strike.call_change || 0) >= 0 ? Colors.green : Colors.red }]}>
                    {(strike.call_change || 0) >= 0 ? '+' : ''}{strike.call_change?.toFixed(2) ?? '—'}</Text>
                  <Text style={styles.oiText}>OI: {(strike.call_oi ?? 0).toLocaleString()}</Text>
                </View>

                <View style={styles.strikeCol}>
                  <Text style={styles.strikeText}>{strike.strike_price.toLocaleString()}</Text>
                  <Text style={styles.pcrText}>PCR: {pcr}</Text>
                </View>

                <View style={styles.sideCol}>
                  <Text style={styles.ltpText}>{strike.put_ltp?.toFixed(2) ?? '—'}</Text>
                  <Text style={[styles.changeText, { color: (strike.put_change || 0) >= 0 ? Colors.green : Colors.red }]}>
                    {(strike.put_change || 0) >= 0 ? '+' : ''}{strike.put_change?.toFixed(2) ?? '—'}</Text>
                  <Text style={styles.oiText}>OI: {(strike.put_oi ?? 0).toLocaleString()}</Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      )}

      {!isLoading && !error && !chainData && (
        <View style={styles.centered}>
          <Text style={styles.emptyText}>No option chain data available</Text>
        </View>
      )}

      <View style={styles.footer} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 12,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  headerTitle: { color: Colors.white, fontSize: 18, fontWeight: '700' },
  headerSub: { color: 'rgba(255,255,255,0.8)', fontSize: 13, marginTop: 2 },
  expiryRow: { flexDirection: 'row', gap: 8, paddingBottom: 4 },
  expiryTab: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  expiryTabActive: { backgroundColor: Colors.white },
  expiryTabText: { fontSize: 12, color: 'rgba(255,255,255,0.9)', fontWeight: '500' },
  expiryTabActiveText: { color: Colors.primary, fontWeight: '700' },
  strikeTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  chainHeader: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: Colors.grayLight,
  },
  headerCol: { flex: 1, alignItems: 'center' },
  headerColText: { fontSize: 10, fontWeight: '700', color: Colors.textLight },
  chainRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: Colors.cardBackground,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  chainRowActive: { backgroundColor: Colors.primary + '10' },
  sideCol: { flex: 1, alignItems: 'center' },
  strikeCol: {
    minWidth: 80,
    alignItems: 'center',
    justifyContent: 'center',
  },
  strikeText: { fontSize: 14, fontWeight: '700', color: Colors.primary },
  pcrText: { fontSize: 10, color: Colors.textLight, marginTop: 2 },
  ltpText: { fontSize: 14, fontWeight: '700', color: Colors.text },
  changeText: { fontSize: 11, marginTop: 2, fontWeight: '600' },
  oiText: { fontSize: 10, color: Colors.gray, marginTop: 2 },
  footer: { height: 8 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  errorText: { fontSize: 14, color: Colors.red, textAlign: 'center', marginBottom: 12 },
  retryBtn: { backgroundColor: Colors.primary, paddingHorizontal: 20, paddingVertical: 8, borderRadius: 8 },
  retryText: { color: Colors.white, fontWeight: '600' },
  emptyText: { fontSize: 14, color: Colors.textLight },
});
