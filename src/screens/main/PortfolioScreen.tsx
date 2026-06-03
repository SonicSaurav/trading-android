import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, StatusBar,
  Dimensions, RefreshControl,
} from 'react-native';
import Colors from '../../constants/Colors';
import { useAuthStore, usePositionStore, useMarketStore } from '../../store';
import { useWebSocket } from '../../hooks';
import type { PortfolioSummary } from '../../types';

const { width } = Dimensions.get('window');

export default function PortfolioScreen({ navigation }: any) {
  const { user } = useAuthStore();
  const { positions, summary, fetchPositions, fetchSummary, isLoading } = usePositionStore();
  const { quotes } = useMarketStore();
  const { subscribe, unsubscribe } = useWebSocket(user?.id || null);
  const [selectedTab, setSelectedTab] = useState('Holdings');
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await Promise.all([fetchPositions(), fetchSummary()]);
    setRefreshing(false);
  }, [fetchPositions, fetchSummary]);

  useEffect(() => {
    fetchPositions();
    fetchSummary();
  }, []);

  useEffect(() => {
    const tokens = positions.map((p) => p.instrument_token);
    if (tokens.length > 0 && user?.id) {
      subscribe(tokens);
      return () => unsubscribe(tokens);
    }
  }, [positions.length, user?.id]);

  const holdingList = positions.filter((p) => p.is_open).map((pos) => {
    const quote = quotes[`${pos.exchange_segment}|${pos.instrument_token}`];
    const ltp = quote?.ltp || pos.current_price || pos.buy_price;
    const pl = (ltp - pos.buy_price) * pos.remaining_quantity;
    const plPercent = pos.buy_price > 0 ? ((ltp - pos.buy_price) / pos.buy_price) * 100 : 0;
    return {
      symbol: pos.trading_symbol,
      name: pos.trading_symbol,
      qty: pos.remaining_quantity,
      avgPrice: pos.buy_price,
      ltp,
      pl,
      plPercent,
      isUp: pl >= 0,
      exchange: pos.exchange_segment,
    };
  });

  const donutSegments = [
    { label: 'IT', percent: 32, color: '#003366' },
    { label: 'Energy', percent: 24, color: '#0080ff' },
    { label: 'Banking', percent: 22, color: '#00a86b' },
    { label: 'FMCG', percent: 14, color: '#f0b429' },
    { label: 'Other', percent: 8, color: '#8e8e93' },
  ];

  const portfolioData: PortfolioSummary = summary || {
    market: 'india',
    capital: 0,
    available_margin: 0,
    margin_used: 0,
    invested: 0,
    unrealized_pnl: 0,
    realized_pnl: 0,
    total_pnl: 0,
    total_orders: 0,
    open_positions: 0,
    portfolio_value: 0,
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.primary} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        <View style={styles.header}>
          <View style={styles.headerRow}>
            <Text style={styles.headerTitle}>Portfolio</Text>
            <View style={styles.headerRight}>
              <TouchableOpacity style={styles.iconBtn}><Text style={{ fontSize: 18 }}>🔍</Text></TouchableOpacity>
              <TouchableOpacity style={styles.iconBtn}><Text style={{ fontSize: 18 }}>🔔</Text></TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={styles.valueCard}>
          <View style={styles.valueRow}>
            <View>
              <Text style={styles.valueLabel}>Total Portfolio Value</Text>
              <Text style={styles.valueMain}>Rs{portfolioData.portfolio_value?.toFixed(2) || '0.00'}</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.valueLabel}>Unrealized P&L</Text>
              <Text style={[styles.plAmount, { color: (portfolioData.unrealized_pnl || 0) >= 0 ? Colors.green : Colors.red }]}>
                {(portfolioData.unrealized_pnl || 0) >= 0 ? '+' : ''}Rs{(portfolioData.unrealized_pnl || 0).toFixed(2)}
              </Text>
              <View style={[styles.badge, { backgroundColor: (portfolioData.unrealized_pnl || 0) >= 0 ? Colors.greenLight : Colors.redLight }]}>
                <Text style={[styles.badgeText, { color: (portfolioData.unrealized_pnl || 0) >= 0 ? Colors.green : Colors.red }]}>
                  {portfolioData.portfolio_value > 0 ? ((portfolioData.unrealized_pnl / portfolioData.portfolio_value) * 100).toFixed(2) : '0.00'}%
                </Text>
              </View>
            </View>
          </View>
          <View style={styles.miniStats}>
            <View style={styles.miniStatItem}>
              <Text style={styles.miniStatLabel}>Realized P&L</Text>
              <Text style={[styles.miniStatValue, { color: (portfolioData.realized_pnl || 0) >= 0 ? Colors.green : Colors.red }]}>
                {(portfolioData.realized_pnl || 0) >= 0 ? '+' : ''}Rs{(portfolioData.realized_pnl || 0).toFixed(2)}
              </Text>
            </View>
            <View style={styles.dividerLine} />
            <View style={styles.miniStatItem}>
              <Text style={styles.miniStatLabel}>Invested</Text>
              <Text style={styles.miniStatValue}>Rs{(portfolioData.invested || 0).toFixed(2)}</Text>
            </View>
            <View style={styles.dividerLine} />
            <View style={styles.miniStatItem}>
              <Text style={styles.miniStatLabel}>Margin Used</Text>
              <Text style={styles.miniStatValue}>Rs{(portfolioData.margin_used || 0).toFixed(2)}</Text>
            </View>
          </View>
        </View>

        <View style={styles.tabRow}>
          {['Holdings', 'Positions', 'Fund'].map((tab) => (
            <TouchableOpacity key={tab} activeOpacity={0.8} onPress={() => setSelectedTab(tab)}
              style={[styles.tabItem, selectedTab === tab && styles.activeTabItem]}>
              <Text style={[styles.tabText, selectedTab === tab && styles.activeTabText]}>{tab}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {selectedTab === 'Holdings' && (
          <>
            <View style={styles.holdingsContainer}>
              <View style={styles.holdingHeader}>
                <Text style={styles.holdingHeaderText}>Symbol</Text>
                <Text style={[styles.holdingHeaderText, { textAlign: 'right' }]}>Avg | LTP</Text>
                <Text style={[styles.holdingHeaderText, { textAlign: 'right' }]}>P&L</Text>
              </View>
              {holdingList.map((stock) => (
                <TouchableOpacity key={stock.symbol} style={styles.holdingRow}
                  onPress={() => navigation.navigate('StockDetail', { symbol: stock.symbol, token: stock.symbol })}>
                  <View style={styles.holdingNameCol}>
                    <Text style={styles.holdingSymbol}>{stock.symbol}</Text>
                    <Text style={styles.holdingQty}>Qty: {stock.qty}</Text>
                  </View>
                  <View style={styles.holdingPriceCol}>
                    <Text style={styles.holdingPrice}>{stock.avgPrice.toFixed(1)}</Text>
                    <Text style={styles.holdingLtp}>{stock.ltp.toFixed(1)}</Text>
                  </View>
                  <View style={styles.holdingPlCol}>
                    <Text style={[styles.holdingPl, { color: stock.pl >= 0 ? Colors.green : Colors.red }]}>
                      {stock.pl >= 0 ? '+' : ''}Rs{stock.pl.toFixed(0)}
                    </Text>
                    <View style={[styles.holdingBadge, { backgroundColor: stock.pl >= 0 ? Colors.greenLight : Colors.redLight }]}>
                      <Text style={[styles.holdingBadgeText, { color: stock.pl >= 0 ? Colors.green : Colors.red }]}>
                        {stock.plPercent >= 0 ? '+' : ''}{stock.plPercent.toFixed(2)}%
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
              {holdingList.length === 0 && !isLoading && (
                <View style={styles.emptyState}>
                  <Text style={{ fontSize: 36, marginBottom: 8 }}>📊</Text>
                  <Text style={styles.emptyTitle}>No holdings yet</Text>
                  <Text style={styles.emptyDesc}>Start trading to build your portfolio.</Text>
                </View>
              )}
            </View>

            <View style={styles.sectorCard}>
              <Text style={styles.sectionTitle}>Sector Allocation</Text>
              <View style={styles.sectorChart}>
                {donutSegments.map((seg, index) => (
                  <View key={seg.label} style={[styles.segment, { backgroundColor: seg.color, width: `${seg.percent}%` }]} />
                ))}
              </View>
              <View style={styles.sectorLegend}>
                {donutSegments.map((seg) => (
                  <View key={seg.label} style={styles.legendRow}>
                    <View style={[styles.legendDot, { backgroundColor: seg.color }]} />
                    <Text style={styles.legendLabel}>{seg.label}</Text>
                    <Text style={styles.legendValue}>{seg.percent}%</Text>
                  </View>
                ))}
              </View>
            </View>
          </>
        )}

        {selectedTab === 'Positions' && (
          <View style={styles.paddedCard}>
            <Text style={styles.sectionTitle}>Positions</Text>
            {positions.filter((p) => p.is_open).length === 0 ? (
              <View style={styles.emptyState}>
                <Text style={{ fontSize: 36, marginBottom: 8 }}>📊</Text>
                <Text style={styles.emptyTitle}>No open positions</Text>
                <Text style={styles.emptyDesc}>You don't have any open F&O or intraday positions.</Text>
                <TouchableOpacity style={styles.emptyBtn} onPress={() => navigation.navigate('WatchlistTab')}>
                  <Text style={styles.emptyBtnText}>Start Trading</Text>
                </TouchableOpacity>
              </View>
            ) : (
              positions.filter((p) => p.is_open).map((pos) => (
                <TouchableOpacity key={pos.id} style={styles.positionRow}
                  onPress={() => navigation.navigate('StockDetail', { symbol: pos.trading_symbol })}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.stockSymbol}>{pos.trading_symbol}</Text>
                    <Text style={styles.stockExchange}>{pos.exchange_segment} - {pos.product}</Text>
                  </View>
                  <View style={{ alignItems: 'flex-end' }}>
                    <Text style={styles.stockLtp}>{pos.remaining_quantity} @ {pos.buy_price.toFixed(2)}</Text>
                    <Text style={[styles.stockChangeUp, { color: pos.unrealized_pnl >= 0 ? Colors.green : Colors.red, backgroundColor: pos.unrealized_pnl >= 0 ? Colors.greenLight : Colors.redLight }]}>
                      P&L: {pos.unrealized_pnl >= 0 ? '+' : ''}Rs{pos.unrealized_pnl.toFixed(0)}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))
            )}
          </View>
        )}

        {selectedTab === 'Fund' && (
          <View style={styles.paddedCard}>
            <Text style={styles.sectionTitle}>Funds</Text>
            <View style={styles.fundRow}>
              <Text style={styles.fundLabel}>Available Balance</Text>
              <Text style={styles.fundValue}>Rs{(portfolioData.available_margin || 0).toFixed(2)}</Text>
            </View>
            <View style={styles.fundRow}>
              <Text style={styles.fundLabel}>Used Margin</Text>
              <Text style={styles.fundValue}>Rs{(portfolioData.margin_used || 0).toFixed(2)}</Text>
            </View>
            <View style={styles.fundRow}>
              <Text style={styles.fundLabel}>Total Capital</Text>
              <Text style={styles.fundValue}>Rs{(portfolioData.capital || 0).toFixed(2)}</Text>
            </View>
            <View style={styles.fundDivider} />
            <TouchableOpacity style={styles.fundActionBtn}><Text style={styles.fundActionText}>Add Funds</Text></TouchableOpacity>
            <TouchableOpacity style={[styles.fundActionBtn, { marginTop: 8 }]}>
              <Text style={styles.fundActionText}>Withdraw</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { backgroundColor: Colors.primary, paddingHorizontal: 16, paddingTop: 12, paddingBottom: 16, borderBottomLeftRadius: 20, borderBottomRightRadius: 20 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { color: Colors.white, fontSize: 20, fontWeight: '700' },
  headerRight: { flexDirection: 'row', gap: 12 },
  iconBtn: { padding: 4 },
  valueCard: { backgroundColor: Colors.cardBackground, borderRadius: 14, padding: 16, marginHorizontal: 12, marginTop: -24, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 6, elevation: 2, borderWidth: 1, borderColor: Colors.cardBorder },
  valueRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  valueLabel: { fontSize: 12, color: Colors.textLight, marginBottom: 4 },
  valueMain: { fontSize: 24, fontWeight: '700', color: Colors.text },
  plAmount: { fontSize: 16, fontWeight: '700' },
  badge: { marginTop: 4, alignSelf: 'flex-end', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4 },
  badgeText: { fontSize: 12, fontWeight: '600' },
  miniStats: { flexDirection: 'row', marginTop: 16, paddingTop: 14, borderTopWidth: 1, borderTopColor: Colors.border },
  miniStatItem: { flex: 1, alignItems: 'center' },
  miniStatLabel: { fontSize: 12, color: Colors.textLight, marginBottom: 2 },
  miniStatValue: { fontSize: 14, fontWeight: '700', color: Colors.text },
  dividerLine: { width: 1, backgroundColor: Colors.border },
  tabRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 16, marginHorizontal: 12, backgroundColor: Colors.grayLight, borderRadius: 10, padding: 4 },
  tabItem: { flex: 1, paddingVertical: 10, borderRadius: 8, alignItems: 'center' },
  activeTabItem: { backgroundColor: Colors.primary },
  tabText: { fontSize: 14, fontWeight: '600', color: Colors.text },
  activeTabText: { color: Colors.white },
  holdingsContainer: { backgroundColor: Colors.cardBackground, borderRadius: 14, marginHorizontal: 12, marginTop: 16, borderWidth: 1, borderColor: Colors.cardBorder, overflow: 'hidden' },
  holdingHeader: { flexDirection: 'row', paddingHorizontal: 12, paddingVertical: 10, backgroundColor: Colors.grayLight, borderTopLeftRadius: 14, borderTopRightRadius: 14 },
  holdingHeaderText: { flex: 1, fontSize: 11, fontWeight: '700', color: Colors.textLight, textTransform: 'uppercase' },
  holdingRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: Colors.border },
  holdingNameCol: { flex: 1 },
  holdingSymbol: { fontSize: 14, fontWeight: '700', color: Colors.text },
  holdingQty: { fontSize: 11, color: Colors.textLight, marginTop: 2 },
  holdingPriceCol: { flex: 1, alignItems: 'center' },
  holdingPrice: { fontSize: 12, color: Colors.textLight },
  holdingLtp: { fontSize: 14, fontWeight: '700', color: Colors.text, marginTop: 2 },
  holdingPlCol: { flex: 1, alignItems: 'flex-end' },
  holdingPl: { fontSize: 14, fontWeight: '700' },
  holdingBadge: { marginTop: 2, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  holdingBadgeText: { fontSize: 11, fontWeight: '600' },
  sectorCard: { backgroundColor: Colors.cardBackground, borderRadius: 14, padding: 16, marginHorizontal: 12, marginTop: 16, marginBottom: 24, borderWidth: 1, borderColor: Colors.cardBorder },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: Colors.text, marginBottom: 12 },
  sectorChart: { height: 12, borderRadius: 6, overflow: 'hidden', flexDirection: 'row', marginBottom: 16 },
  segment: { height: '100%' },
  sectorLegend: { gap: 10 },
  legendRow: { flexDirection: 'row', alignItems: 'center' },
  legendDot: { width: 10, height: 10, borderRadius: 5, marginRight: 8 },
  legendLabel: { flex: 1, fontSize: 13, color: Colors.text },
  legendValue: { fontSize: 13, fontWeight: '700', color: Colors.text },
  paddedCard: { backgroundColor: Colors.cardBackground, borderRadius: 14, padding: 16, marginHorizontal: 12, marginTop: 16, marginBottom: 24, borderWidth: 1, borderColor: Colors.cardBorder },
  emptyState: { alignItems: 'center', paddingVertical: 40 },
  emptyTitle: { fontSize: 16, fontWeight: '700', color: Colors.text, marginBottom: 4 },
  emptyDesc: { fontSize: 13, color: Colors.textLight, textAlign: 'center', marginBottom: 20, maxWidth: 260 },
  emptyBtn: { backgroundColor: Colors.primary, paddingHorizontal: 20, paddingVertical: 10, borderRadius: 8 },
  emptyBtnText: { color: Colors.white, fontWeight: '600', fontSize: 14 },
  positionRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: Colors.border },
  stockSymbol: { fontSize: 14, fontWeight: '700', color: Colors.text },
  stockExchange: { fontSize: 11, color: Colors.textLight, marginTop: 2 },
  stockLtp: { fontSize: 14, fontWeight: '600', color: Colors.text },
  stockChangeUp: { fontSize: 12, fontWeight: '600', marginTop: 2, backgroundColor: Colors.greenLight, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  fundRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: Colors.border },
  fundLabel: { fontSize: 14, color: Colors.textLight },
  fundValue: { fontSize: 14, fontWeight: '700', color: Colors.text },
  fundDivider: { height: 12 },
  fundActionBtn: { borderWidth: 1, borderColor: Colors.primary, borderRadius: 8, paddingVertical: 12, alignItems: 'center' },
  fundActionText: { color: Colors.primary, fontWeight: '600', fontSize: 14 },
});
