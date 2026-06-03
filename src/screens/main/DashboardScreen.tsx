import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Dimensions,
} from 'react-native';
import Colors from '../../constants/Colors';

const { width } = Dimensions.get('window');

const marketIndices = [
  { name: 'NIFTY 50', value: '22,456.80', change: '+0.45%', isUp: true },
  { name: 'SENSEX', value: '73,120.50', change: '+0.38%', isUp: true },
  { name: 'BANKNIFTY', value: '47,890.20', change: '-0.12%', isUp: false },
  { name: 'FINNIFTY', value: '19,780.40', change: '+0.67%', isUp: true },
];

const portfolioSnapshot = {
  totalValue: 125430.5,
  dayPL: 2340.2,
  totalPL: 18450.75,
  dayChange: 1.89,
};

const quickActions = [
  { label: 'Stocks', emoji: '📈', route: 'StockDetail' },
  { label: 'IPO', emoji: '📋', route: 'IPO' },
  { label: 'Mutual Fund', emoji: '🏦', route: 'MutualFunds' },
  { label: 'SIP', emoji: '💰', route: 'SipCalculator' },
  { label: 'F&O', emoji: '📊', route: 'OptionChain' },
  { label: 'MTF', emoji: '⚡', route: 'StockDetail' },
  { label: 'Bonds', emoji: '📄', route: 'StockDetail' },
  { label: 'Research', emoji: '🔍', route: 'IPO' },
];

const topGainers = [
  { symbol: 'RELIANCE', ltp: 2876.45, change: '+2.34%', isUp: true },
  { symbol: 'TCS', ltp: 3890.2, change: '+1.89%', isUp: true },
  { symbol: 'INFY', ltp: 1540.65, change: '+1.56%', isUp: true },
  { symbol: 'HDFCBANK', ltp: 1456.8, change: '+1.42%', isUp: true },
  { symbol: 'ITC', ltp: 420.3, change: '+1.28%', isUp: true },
];

const topLosers = [
  { symbol: 'ADANIENT', ltp: 2150.3, change: '-2.15%', isUp: false },
  { symbol: 'TATAMOTORS', ltp: 890.45, change: '-1.78%', isUp: false },
  { symbol: 'ICICIBANK', ltp: 985.2, change: '-1.34%', isUp: false },
  { symbol: 'WIPRO', ltp: 465.8, change: '-1.12%', isUp: false },
  { symbol: 'SBIN', ltp: 780.1, change: '-0.98%', isUp: false },
];

const marketNews = [
  {
    headline: 'RBI keeps repo rate unchanged at 6.5%',
    time: '2 hours ago',
    source: 'Mint',
  },
  {
    headline: 'Reliance Industries to invest ₹1.5 lakh cr in green energy',
    time: '4 hours ago',
    source: 'ET Now',
  },
  {
    headline: 'Sensex likely to hit 80,000 by year-end, say analysts',
    time: '6 hours ago',
    source: 'CNBC-TV18',
  },
];

export default function DashboardScreen({ navigation }: any) {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.primary} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.headerRow}>
            <Text style={styles.logo}>Kotak Neo</Text>
            <View style={styles.headerRight}>
              <TouchableOpacity
                onPress={() => navigation.navigate('MarketIndices')}
                style={styles.bellBtn}
              >
                <Text style={{ fontSize: 20 }}>🔔</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.avatar}>
                <Text style={styles.avatarText}>JD</Text>
              </TouchableOpacity>
            </View>
          </View>
          <Text style={styles.welcome}>Good Morning, John!</Text>
        </View>

        <View style={styles.indexRow}>
          {marketIndices.map((index) => (
            <TouchableOpacity
              key={index.name}
              style={styles.indexCard}
              onPress={() => navigation.navigate('MarketIndices')}
            >
              <Text style={styles.indexName}>{index.name}</Text>
              <Text style={styles.indexValue}>{index.value}</Text>
              <Text
                style={[
                  styles.indexChange,
                  {
                    color: index.isUp ? Colors.green : Colors.red,
                    backgroundColor: index.isUp
                      ? Colors.greenLight
                      : Colors.redLight,
                  },
                ]}
              >
                {index.change}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Portfolio Summary</Text>
          <View style={styles.plRow}>
            <View>
              <Text style={styles.plLabel}>Total Value</Text>
              <Text style={styles.plValue}>
                ₹{portfolioSnapshot.totalValue.toLocaleString('en-IN', {
                  minimumFractionDigits: 2,
                })}
              </Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.plLabel}>Day P&L</Text>
              <Text
                style={[
                  styles.plValue,
                  {
                    color: portfolioSnapshot.dayPL >= 0 ? Colors.green : Colors.red,
                  },
                ]}
              >
                {portfolioSnapshot.dayPL >= 0 ? '+' : ''}₹
                {portfolioSnapshot.dayPL.toLocaleString('en-IN', {
                  minimumFractionDigits: 2,
                })}
              </Text>
            </View>
          </View>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${portfolioSnapshot.dayChange}%`,
                  backgroundColor:
                    portfolioSnapshot.dayPL >= 0 ? Colors.green : Colors.red,
                },
              ]}
            />
          </View>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            {quickActions.map((action) => (
              <TouchableOpacity
                key={action.label + action.route}
                style={styles.actionItem}
                onPress={() => navigation.navigate(action.route)}
              >
                <View style={styles.actionIconBox}>
                  <Text style={styles.actionEmoji}>{action.emoji}</Text>
                </View>
                <Text style={styles.actionLabel}>{action.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.sectionCard}>
          <View style={styles.subSectionHeader}>
            <Text style={styles.sectionTitle}>Top Gainers</Text>
          </View>
          {topGainers.map((stock) => (
            <TouchableOpacity
              key={stock.symbol}
              style={styles.stockRow}
              onPress={() => navigation.navigate('StockDetail', { symbol: stock.symbol })}
            >
              <View style={{ flex: 1 }}>
                <Text style={styles.stockSymbol}>{stock.symbol}</Text>
                <Text style={styles.stockExchange}>EQ - NSE</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={styles.stockLtp}>{stock.ltp.toFixed(2)}</Text>
                <Text style={styles.stockChangeUp}>{stock.change}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.sectionCard}>
          <View style={styles.subSectionHeader}>
            <Text style={styles.sectionTitle}>Top Losers</Text>
          </View>
          {topLosers.map((stock) => (
            <TouchableOpacity
              key={stock.symbol}
              style={styles.stockRow}
              onPress={() => navigation.navigate('StockDetail', { symbol: stock.symbol })}
            >
              <View style={{ flex: 1 }}>
                <Text style={styles.stockSymbol}>{stock.symbol}</Text>
                <Text style={styles.stockExchange}>EQ - NSE</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={styles.stockLtp}>{stock.ltp.toFixed(2)}</Text>
                <Text style={styles.stockChangeDown}>{stock.change}</Text>
              </View>
            </TouchableOpacity>
          ))}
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
  header: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  logo: {
    color: Colors.white,
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  bellBtn: { padding: 4 },
  avatar: {
    backgroundColor: Colors.accent,
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: { color: Colors.white, fontSize: 14, fontWeight: '700' },
  welcome: { color: 'rgba(255,255,255,0.85)', fontSize: 14 },
  indexRow: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    marginTop: -24,
    gap: 8,
  },
  indexCard: {
    backgroundColor: Colors.cardBackground,
    borderRadius: 12,
    padding: 10,
    flex: 1,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  indexName: { fontSize: 11, color: Colors.textLight, fontWeight: '600', marginBottom: 4 },
  indexValue: { fontSize: 13, fontWeight: '700', color: Colors.text },
  indexChange: {
    fontSize: 11,
    fontWeight: '600',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginTop: 4,
  },
  sectionCard: {
    backgroundColor: Colors.cardBackground,
    borderRadius: 14,
    padding: 16,
    marginHorizontal: 12,
    marginTop: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 12,
  },
  subSectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  plRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  plLabel: { fontSize: 12, color: Colors.textLight, marginBottom: 4 },
  plValue: { fontSize: 18, fontWeight: '700', color: Colors.text },
  progressBar: {
    height: 6,
    backgroundColor: Colors.grayLight,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: { height: '100%', borderRadius: 3 },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  actionItem: {
    width: (width - 32 - 32) / 4,
    alignItems: 'center',
    marginBottom: 14,
  },
  actionIconBox: {
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: Colors.grayLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  actionEmoji: { fontSize: 24 },
  actionLabel: { fontSize: 12, color: Colors.text, fontWeight: '500', textAlign: 'center' },
  stockRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  stockSymbol: { fontSize: 14, fontWeight: '700', color: Colors.text },
  stockExchange: { fontSize: 11, color: Colors.textLight, marginTop: 2 },
  stockLtp: { fontSize: 14, fontWeight: '600', color: Colors.text },
  stockChangeUp: {
    fontSize: 12,
    color: Colors.green,
    fontWeight: '600',
    marginTop: 2,
    backgroundColor: Colors.greenLight,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  stockChangeDown: {
    fontSize: 12,
    color: Colors.red,
    fontWeight: '600',
    marginTop: 2,
    backgroundColor: Colors.redLight,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  newsItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  newsHeadline: { fontSize: 14, color: Colors.text, fontWeight: '600', lineHeight: 20 },
  newsMetaRow: { flexDirection: 'row', marginTop: 6, gap: 12 },
  newsSource: { fontSize: 11, color: Colors.accent, fontWeight: '600' },
  newsTime: { fontSize: 11, color: Colors.textLight },
});
