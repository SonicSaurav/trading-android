import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, StatusBar,
  TextInput, RefreshControl,
} from 'react-native';
import Colors from '../../constants/Colors';
import { useAuthStore, useMarketStore, useWatchlistStore } from '../../store';
import { useWebSocket } from '../../hooks';

export default function MarketWatchScreen({ navigation }: any) {
  const { user } = useAuthStore();
  const { quotes } = useMarketStore();
  const { items, lists, activeListId, fetchLists, setActiveList, fetchWatchlist, isLoading } = useWatchlistStore();
  const { subscribe, unsubscribe } = useWebSocket(user?.id || null);
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchLists();
    if (activeListId) await fetchWatchlist();
    setRefreshing(false);
  }, [fetchLists, fetchWatchlist, activeListId]);

  useEffect(() => {
    fetchLists();
  }, []);

  useEffect(() => {
    if (activeListId) {
      fetchWatchlist();
    }
  }, [activeListId]);

  useEffect(() => {
    const tokens = items.map((i) => i.instrument_token);
    if (tokens.length > 0 && user?.id) {
      subscribe(tokens);
      return () => unsubscribe(tokens);
    }
  }, [items.map((i) => i.instrument_token).join(','), user?.id]);

  const filtered = searchQuery
    ? items.filter((s) => s.trading_symbol.toLowerCase().includes(searchQuery.toLowerCase()) || (s.display_name || '').toLowerCase().includes(searchQuery.toLowerCase()))
    : items;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.primary} />
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <Text style={styles.headerTitle}>Market Watch</Text>
          <View style={styles.headerRight}>
            <TouchableOpacity onPress={() => navigation.navigate('StockDetail')} style={styles.iconBtn}>
              <Text style={{ fontSize: 18 }}>⊕</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconBtn}><Text style={{ fontSize: 18 }}>⚙</Text></TouchableOpacity>
          </View>
        </View>
        <View style={styles.searchBar}>
          <Text style={{ fontSize: 16, color: Colors.gray }}>🔍</Text>
          <TextInput style={styles.searchInput} placeholder="Search stocks, scrips..." placeholderTextColor={Colors.gray}
            value={searchQuery} onChangeText={setSearchQuery} />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}><Text style={{ fontSize: 16, color: Colors.gray }}>✕</Text></TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.watchlistTabs}>
          {lists.map((wl) => (
            <TouchableOpacity key={wl.id} activeOpacity={0.8} onPress={() => setActiveList(wl.id)}
              style={[styles.watchlistTab, activeListId === wl.id && styles.activeWatchlistTab]}>
              <Text style={[styles.watchlistTabText, activeListId === wl.id && styles.activeWatchlistTabText]}>{wl.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.stockListHeader}>
          <Text style={styles.stockListHeaderText}>Symbol</Text>
          <Text style={[styles.stockListHeaderText, { flex: 1, textAlign: 'center' }]}>LTP</Text>
          <Text style={[styles.stockListHeaderText, { textAlign: 'right' }]}>%</Text>
        </View>

        <View style={styles.stockList}>
          {filtered.map((stock) => {
            const quote = quotes[`${stock.exchange_segment}|${stock.instrument_token}`];
            const ltp = quote?.ltp || 0;
            const change = quote?.net_change_pct || 0;
            const isUp = change >= 0;
            return (
              <TouchableOpacity key={stock.id} style={styles.stockItem}
                onPress={() => navigation.navigate('StockDetail', { symbol: stock.trading_symbol, token: stock.instrument_token, segment: stock.exchange_segment })}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.itemSymbol}>{stock.trading_symbol}</Text>
                  <Text style={styles.itemName}>{stock.display_name || stock.exchange_segment}</Text>
                </View>
                <View style={{ flex: 1, alignItems: 'center' }}>
                  <Text style={styles.itemLtp}>{ltp > 0 ? ltp.toFixed(2) : '--'}</Text>
                  <Text style={styles.itemRange}>
                    H:{quote?.high_price?.toFixed(0) || '--'} L:{quote?.low_price?.toFixed(0) || '--'}
                  </Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={[styles.itemChange, { color: isUp ? Colors.green : Colors.red }]}>
                    {isUp ? '+' : ''}{change.toFixed(2)}%
                  </Text>
                  <TouchableOpacity style={styles.buyBtn}
                    onPress={() => navigation.navigate('OrderPlacement', { symbol: stock.trading_symbol, ltp, type: 'BUY', token: stock.instrument_token, segment: stock.exchange_segment })}>
                    <Text style={styles.buyBtnText}>B</Text>
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            );
          })}
          {filtered.length === 0 && !isLoading && (
            <View style={styles.emptyState}>
              <Text style={{ fontSize: 36, marginBottom: 8 }}>🔍</Text>
              <Text style={styles.emptyTitle}>No stocks found</Text>
              <Text style={styles.emptyDesc}>Try a different search term.</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { backgroundColor: Colors.primary, paddingHorizontal: 16, paddingTop: 12, paddingBottom: 14, borderBottomLeftRadius: 20, borderBottomRightRadius: 20 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  headerTitle: { color: Colors.white, fontSize: 20, fontWeight: '700' },
  headerRight: { flexDirection: 'row', gap: 12 },
  iconBtn: { padding: 4 },
  searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 10, paddingHorizontal: 12, height: 42, gap: 8 },
  searchInput: { flex: 1, color: Colors.white, fontSize: 14 },
  watchlistTabs: { flexDirection: 'row', paddingHorizontal: 12, paddingVertical: 10, gap: 8 },
  watchlistTab: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: Colors.grayLight },
  activeWatchlistTab: { backgroundColor: Colors.primary },
  watchlistTabText: { fontSize: 13, fontWeight: '600', color: Colors.text },
  activeWatchlistTabText: { color: Colors.white },
  stockListHeader: { flexDirection: 'row', paddingHorizontal: 16, paddingVertical: 8, backgroundColor: Colors.grayLight, marginHorizontal: 12, borderRadius: 8 },
  stockListHeaderText: { fontSize: 11, fontWeight: '700', color: Colors.textLight, textTransform: 'uppercase', flex: 1 },
  stockList: { marginHorizontal: 12, marginTop: 8, marginBottom: 24 },
  stockItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.cardBackground, borderRadius: 10, padding: 12, marginBottom: 8, borderWidth: 1, borderColor: Colors.cardBorder },
  itemSymbol: { fontSize: 14, fontWeight: '700', color: Colors.text },
  itemName: { fontSize: 11, color: Colors.textLight, marginTop: 1 },
  itemLtp: { fontSize: 14, fontWeight: '700', color: Colors.text },
  itemRange: { fontSize: 10, color: Colors.textLight, marginTop: 2 },
  itemChange: { fontSize: 13, fontWeight: '700' },
  buyBtn: { backgroundColor: Colors.green, borderRadius: 6, width: 28, height: 28, justifyContent: 'center', alignItems: 'center', marginTop: 4 },
  buyBtnText: { color: Colors.white, fontSize: 12, fontWeight: '700' },
  emptyState: { alignItems: 'center', paddingVertical: 40 },
  emptyTitle: { fontSize: 16, fontWeight: '700', color: Colors.text, marginBottom: 4 },
  emptyDesc: { fontSize: 13, color: Colors.textLight },
});
