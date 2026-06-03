import React, { useEffect, useCallback } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, StatusBar,
  Dimensions, RefreshControl,
} from 'react-native';
import Colors from '../../constants/Colors';
import { useAuthStore, useMarketStore, usePositionStore, useOrderStore } from '../../store';
import { useWebSocket } from '../../hooks';

const { width } = Dimensions.get('window');

const quickActions = [
  { label: 'Stocks', route: 'StockDetail' },
  { label: 'IPO', route: 'IPO' },
  { label: 'Mutual Fund', route: 'MutualFunds' },
  { label: 'SIP', route: 'SipCalculator' },
  { label: 'F&O', route: 'OptionChain' },
];

const marketNews = [
  { headline: 'RBI keeps repo rate unchanged at 6.5%', time: '2 hours ago', source: 'Mint' },
  { headline: 'Reliance Industries to invest Rs1.5 lakh cr in green energy', time: '4 hours ago', source: 'ET Now' },
  { headline: 'Sensex likely to hit 80,000 by year-end', time: '6 hours ago', source: 'CNBC-TV18' },
];

export default function DashboardScreen({ navigation }: any) {
  const { user } = useAuthStore();
  const { indices, wsConnected } = useMarketStore();
  const { summary, fetchSummary } = usePositionStore();
  const { orders, fetchOrders } = useOrderStore();
  const { subscribeIndex } = useWebSocket(user?.id || null);
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await Promise.all([fetchSummary(), fetchOrders()]);
    setRefreshing(false);
  }, [fetchSummary, fetchOrders]);

  useEffect(() => {
    fetchSummary();
    fetchOrders();
  }, []);

  useEffect(() => {
    if (user?.id) {
      subscribeIndex(['NIFTY 50', 'SENSEX', 'BANKNIFTY', 'FINNIFTY']);
    }
  }, [user?.id]);

  const indexNames = ['NIFTY 50', 'SENSEX', 'BANKNIFTY', 'FINNIFTY'];
  const marketIndices = indexNames.map((name) => {
    const idx = indices[name];
    return {
      name,
      value: idx ? idx.ltp.toLocaleString('en-IN', { minimumFractionDigits: 2 }) : '--',
      change: idx ? `${idx.net_change_pct >= 0 ? '+' : ''}${idx.net_change_pct.toFixed(2)}%` : '--',
      isUp: idx ? idx.net_change_pct >= 0 : true,
    };
  });

  const portfolioSnapshot = summary || { portfolio_value: 0, unrealized_pnl: 0, total_pnl: 0, available_margin: 0 };
  const dayChange = portfolioSnapshot.portfolio_value > 0
    ? (portfolioSnapshot.unrealized_pnl / portfolioSnapshot.portfolio_value) * 100 : 0;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.primary} />
      <ScrollView showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}>
        <View style={styles.header}>
          <View style={styles.headerRow}>
            <Text style={styles.logo}>Kotak Neo{wsConnected ? '' : ' (Offline)'}</Text>
            <View style={styles.headerRight}>
              <TouchableOpacity onPress={() => navigation.navigate('MarketIndices')} style={styles.bellBtn}>
                <Text style={{ fontSize: 20 }}>Bell</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.avatar}>
                <Text style={styles.avatarText}>{user?.username?.slice(0,2).toUpperCase() || 'JD'}</Text>
              </TouchableOpacity>
            </View>
          </View>
          <Text style={styles.welcome}>Good Morning, {user?.username || 'John'}!</Text>
        </View>

        <View style={styles.indexRow}>
          {marketIndices.map((index) => (
            <TouchableOpacity key={index.name} style={styles.indexCard} onPress={() => navigation.navigate('MarketIndices')}>
              <Text style={styles.indexName}>{index.name}</Text>
              <Text style={styles.indexValue}>{index.value}</Text>
              <Text style={[styles.indexChange, { color: index.isUp ? Colors.green : Colors.red, backgroundColor: index.isUp ? Colors.greenLight : Colors.redLight }]}>{index.change}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Portfolio Summary</Text>
          <View style={styles.plRow}>
            <View>
              <Text style={styles.plLabel}>Total Value</Text>
              <Text style={styles.plValue}>Rs{portfolioSnapshot.portfolio_value.toFixed(2)}</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.plLabel}>Day P&L</Text>
              <Text style={[styles.plValue, { color: portfolioSnapshot.unrealized_pnl >= 0 ? Colors.green : Colors.red }]}>
                {portfolioSnapshot.unrealized_pnl >= 0 ? '+' : ''}Rs{portfolioSnapshot.unrealized_pnl.toFixed(2)}
              </Text>
            </View>
          </View>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${Math.min(Math.abs(dayChange), 100)}%`, backgroundColor: portfolioSnapshot.unrealized_pnl >= 0 ? Colors.green : Colors.red }]} />
          </View>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            {quickActions.map((action) => (
              <TouchableOpacity key={action.label + action.route} style={styles.actionItem} onPress={() => navigation.navigate(action.route)}>
                <View style={styles.actionIconBox}>
                  <Text style={styles.actionLabel}>{action.label[0]}</Text>
                </View>
                <Text style={styles.actionLabel}>{action.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Recent Orders</Text>
          {orders.slice(0, 5).map((order) => (
            <TouchableOpacity key={order.id} style={styles.stockRow} onPress={() => navigation.navigate('OrdersTab')}>
              <View style={{ flex: 1 }}>
                <Text style={styles.stockSymbol}>{order.trading_symbol}</Text>
                <Text style={styles.stockExchange}>{order.exchange_segment} - {order.product}</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={styles.stockLtp}>{order.transaction_type} {order.quantity}</Text>
                <Text style={[styles.stockChangeUp, { backgroundColor: order.status === 'complete' ? Colors.greenLight : Colors.grayLight, color: order.status === 'complete' ? Colors.green : Colors.gray }]}>{order.status}</Text>
              </View>
            </TouchableOpacity>
          ))}
          {orders.length === 0 && (
            <Text style={{ color: Colors.textLight, textAlign: 'center', paddingVertical: 20 }}>No recent orders</Text>
          )}
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Market News</Text>
          {marketNews.map((news, index) => (
            <View key={index} style={styles.newsItem}>
              <Text style={styles.newsHeadline}>{news.headline}</Text>
              <View style={styles.newsMetaRow}>
                <Text style={styles.newsSource}>{news.source}</Text>
                <Text style={styles.newsTime}>{news.time}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { backgroundColor: Colors.primary, paddingHorizontal: 16, paddingTop: 12, paddingBottom: 20, borderBottomLeftRadius: 20, borderBottomRightRadius: 20 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  logo: { color: Colors.white, fontSize: 20, fontWeight: '700', letterSpacing: 0.5 },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  bellBtn: { padding: 4 },
  avatar: { backgroundColor: Colors.accent, width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
  avatarText: { color: Colors.white, fontSize: 14, fontWeight: '700' },
  welcome: { color: 'rgba(255,255,255,0.85)', fontSize: 14 },
  indexRow: { flexDirection: 'row', paddingHorizontal: 12, marginTop: -24, gap: 8 },
  indexCard: { backgroundColor: Colors.cardBackground, borderRadius: 12, padding: 10, flex: 1, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 4, elevation: 2, borderWidth: 1, borderColor: Colors.cardBorder },
  indexName: { fontSize: 11, color: Colors.textLight, fontWeight: '600', marginBottom: 4 },
  indexValue: { fontSize: 13, fontWeight: '700', color: Colors.text },
  indexChange: { fontSize: 11, fontWeight: '600', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, marginTop: 4 },
  sectionCard: { backgroundColor: Colors.cardBackground, borderRadius: 14, padding: 16, marginHorizontal: 12, marginTop: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 1, borderWidth: 1, borderColor: Colors.cardBorder },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: Colors.text, marginBottom: 12 },
  plRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  plLabel: { fontSize: 12, color: Colors.textLight, marginBottom: 4 },
  plValue: { fontSize: 18, fontWeight: '700', color: Colors.text },
  progressBar: { height: 6, backgroundColor: Colors.grayLight, borderRadius: 3, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 3 },
  actionsGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  actionItem: { width: (width - 32 - 32) / 4, alignItems: 'center', marginBottom: 14 },
  actionIconBox: { width: 52, height: 52, borderRadius: 14, backgroundColor: Colors.grayLight, justifyContent: 'center', alignItems: 'center', marginBottom: 6 },
  actionLabel: { fontSize: 12, color: Colors.text, fontWeight: '500', textAlign: 'center' },
  stockRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: Colors.border },
  stockSymbol: { fontSize: 14, fontWeight: '700', color: Colors.text },
  stockExchange: { fontSize: 11, color: Colors.textLight, marginTop: 2 },
  stockLtp: { fontSize: 14, fontWeight: '600', color: Colors.text },
  stockChangeUp: { fontSize: 12, fontWeight: '600', marginTop: 2, backgroundColor: Colors.greenLight, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  newsItem: { paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: Colors.border },
  newsHeadline: { fontSize: 14, color: Colors.text, fontWeight: '600', lineHeight: 20 },
  newsMetaRow: { flexDirection: 'row', marginTop: 6, gap: 12 },
  newsSource: { fontSize: 11, color: Colors.accent, fontWeight: '600' },
  newsTime: { fontSize: 11, color: Colors.textLight },
});
