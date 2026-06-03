import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  TextInput,
} from 'react-native';
import Colors from '../../constants/Colors';

const watchlists = ['Nifty 50', 'Bank Nifty', 'My List', 'F&O'];

const defaultStocks = [
  { symbol: 'RELIANCE', name: 'Reliance Industries', ltp: 2876.45, change: 2.34, isUp: true, dayHigh: 2880.0, dayLow: 2820.0, prevClose: 2810.5, volume: '12.5M' },
  { symbol: 'TCS', name: 'Tata Consultancy', ltp: 3890.2, change: 1.89, isUp: true, dayHigh: 3910.0, dayLow: 3810.0, prevClose: 3818.0, volume: '2.3M' },
  { symbol: 'HDFCBANK', name: 'HDFC Bank Ltd', ltp: 1456.8, change: 1.42, isUp: true, dayHigh: 1462.0, dayLow: 1430.0, prevClose: 1436.4, volume: '8.1M' },
  { symbol: 'INFY', name: 'Infosys Ltd', ltp: 1540.65, change: 1.56, isUp: true, dayHigh: 1550.0, dayLow: 1510.0, prevClose: 1516.9, volume: '5.4M' },
  { symbol: 'ITC', name: 'ITC Limited', ltp: 420.3, change: 1.28, isUp: true, dayHigh: 423.0, dayLow: 415.0, prevClose: 415.0, volume: '15.2M' },
  { symbol: 'ICICIBANK', name: 'ICICI Bank', ltp: 985.2, change: -1.34, isUp: false, dayHigh: 998.0, dayLow: 980.0, prevClose: 998.5, volume: '9.7M' },
  { symbol: 'TATAMOTORS', name: 'Tata Motors', ltp: 890.45, change: -1.78, isUp: false, dayHigh: 910.0, dayLow: 885.0, prevClose: 906.6, volume: '18.3M' },
  { symbol: 'ADANIENT', name: 'Adani Enterprises', ltp: 2150.3, change: -2.15, isUp: false, dayHigh: 2200.0, dayLow: 2130.0, prevClose: 2197.5, volume: '4.1M' },
  { symbol: 'WIPRO', name: 'Wipro Ltd', ltp: 465.8, change: -1.12, isUp: false, dayHigh: 472.0, dayLow: 460.0, prevClose: 471.1, volume: '6.8M' },
  { symbol: 'SBIN', name: 'State Bank of India', ltp: 780.1, change: -0.98, isUp: false, dayHigh: 790.0, dayLow: 775.0, prevClose: 787.8, volume: '11.4M' },
];

export default function MarketWatchScreen({ navigation }: any) {
  const [activeWatchlist, setActiveWatchlist] = useState('Nifty 50');
  const [searchQuery, setSearchQuery] = useState('');
  const [filtered, setFiltered] = useState(defaultStocks);

  const onSearch = (text: string) => {
    setSearchQuery(text);
    const q = text.toLowerCase();
    setFiltered(
      defaultStocks.filter(
        (s) =>
          s.symbol.toLowerCase().includes(q) ||
          s.name.toLowerCase().includes(q)
      )
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.primary} />
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <Text style={styles.headerTitle}>Market Watch</Text>
          <View style={styles.headerRight}>
            <TouchableOpacity
              onPress={() => navigation.navigate('StockDetail')}
              style={styles.iconBtn}
            >
              <Text style={{ fontSize: 18 }}>⊕</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconBtn}>
              <Text style={{ fontSize: 18 }}>⚙</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.searchBar}>
          <Text style={{ fontSize: 16, color: Colors.gray }}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search stocks, scrips..."
            placeholderTextColor={Colors.gray}
            value={searchQuery}
            onChangeText={onSearch}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => onSearch('')}>
              <Text style={{ fontSize: 16, color: Colors.gray }}>✕</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.watchlistTabs}
        >
          {watchlists.map((wl) => (
            <TouchableOpacity
              key={wl}
              activeOpacity={0.8}
              onPress={() => setActiveWatchlist(wl)}
              style={[
                styles.watchlistTab,
                activeWatchlist === wl && styles.activeWatchlistTab,
              ]}
            >
              <Text
                style={[
                  styles.watchlistTabText,
                  activeWatchlist === wl && styles.activeWatchlistTabText,
                ]}
              >
                {wl}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.stockListHeader}>
          <Text style={styles.stockListHeaderText}>Symbol</Text>
          <Text style={[styles.stockListHeaderText, { flex: 1, textAlign: 'center' }]}>LTP</Text>
          <Text style={[styles.stockListHeaderText, { textAlign: 'right' }]}>%</Text>
        </View>

        <View style={styles.stockList}>
          {filtered.map((stock) => (
            <TouchableOpacity
              key={stock.symbol}
              style={styles.stockItem}
              onPress={() =>
                navigation.navigate('StockDetail', { symbol: stock.symbol })
              }
            >
              <View style={{ flex: 1 }}>
                <Text style={styles.itemSymbol}>{stock.symbol}</Text>
                <Text style={styles.itemName}>{stock.name}</Text>
                <Text style={styles.itemVolume}>Vol: {stock.volume}</Text>
              </View>

              <View style={{ flex: 1, alignItems: 'center' }}>
                <Text style={styles.itemLtp}>{stock.ltp.toFixed(2)}</Text>
                <Text style={styles.itemRange}>
                  H:{stock.dayHigh} L:{stock.dayLow}
                </Text>
              </View>

              <View style={{ alignItems: 'flex-end' }}>
                <Text
                  style={[
                    styles.itemChange,
                    { color: stock.isUp ? Colors.green : Colors.red },
                  ]}
                >
                  {stock.isUp ? '+' : ''}
                  {stock.change}%
                </Text>
                <TouchableOpacity
                  style={styles.buyBtn}
                  onPress={() =>
                    navigation.navigate('OrderPlacement', {
                      symbol: stock.symbol,
                      ltp: stock.ltp,
                      type: 'BUY',
                    })
                  }
                >
                  <Text style={styles.buyBtnText}>B</Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))}

          {filtered.length === 0 && (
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
  header: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 14,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  headerTitle: { color: Colors.white, fontSize: 20, fontWeight: '700' },
  headerRight: { flexDirection: 'row', gap: 12 },
  iconBtn: { padding: 4 },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 42,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    color: Colors.white,
    fontSize: 14,
  },
  watchlistTabs: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
  },
  watchlistTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: Colors.grayLight,
  },
  activeWatchlistTab: { backgroundColor: Colors.primary },
  watchlistTabText: { fontSize: 13, fontWeight: '600', color: Colors.text },
  activeWatchlistTabText: { color: Colors.white },
  stockListHeader: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: Colors.grayLight,
    marginHorizontal: 12,
    borderRadius: 8,
  },
  stockListHeaderText: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.textLight,
    textTransform: 'uppercase',
    flex: 1,
  },
  stockList: {
    marginHorizontal: 12,
    marginTop: 8,
    marginBottom: 24,
  },
  stockItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.cardBackground,
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  itemSymbol: { fontSize: 14, fontWeight: '700', color: Colors.text },
  itemName: { fontSize: 11, color: Colors.textLight, marginTop: 1 },
  itemVolume: { fontSize: 10, color: Colors.gray, marginTop: 2 },
  itemLtp: { fontSize: 14, fontWeight: '700', color: Colors.text },
  itemRange: { fontSize: 10, color: Colors.textLight, marginTop: 2 },
  itemChange: { fontSize: 13, fontWeight: '700' },
  buyBtn: {
    backgroundColor: Colors.green,
    borderRadius: 6,
    width: 28,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 4,
  },
  buyBtnText: { color: Colors.white, fontSize: 12, fontWeight: '700' },
  emptyState: { alignItems: 'center', paddingVertical: 40 },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 4,
  },
  emptyDesc: { fontSize: 13, color: Colors.textLight },
});
