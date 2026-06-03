import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import Colors from '../../constants/Colors';

const { width } = Dimensions.get('window');

const portfolioData = {
  totalValue: 125430.5,
  dayPL: 2340.2,
  dayPLPercent: 1.89,
  totalPL: 18450.75,
  totalPLPercent: 17.25,
  investedValue: 106979.75,
};

const holdingList = [
  {
    symbol: 'RELIANCE',
    name: 'Reliance Industries',
    qty: 25,
    avgPrice: 2580.0,
    ltp: 2876.45,
    isUp: true,
    dayChange: 2.34,
    totalChange: 12.44,
    sector: 'Energy',
  },
  {
    symbol: 'TCS',
    name: 'Tata Consultancy',
    qty: 15,
    avgPrice: 3600.0,
    ltp: 3890.2,
    isUp: true,
    dayChange: 1.89,
    totalChange: 8.06,
    sector: 'Technology',
  },
  {
    symbol: 'HDFCBANK',
    name: 'HDFC Bank',
    qty: 40,
    avgPrice: 1380.0,
    ltp: 1456.8,
    isUp: true,
    dayChange: 1.42,
    totalChange: 5.56,
    sector: 'Banking',
  },
  {
    symbol: 'INFY',
    name: 'Infosys Ltd',
    qty: 30,
    avgPrice: 1480.0,
    ltp: 1540.65,
    isUp: true,
    dayChange: 1.56,
    totalChange: 4.09,
    sector: 'Technology',
  },
  {
    symbol: 'ITC',
    name: 'ITC Limited',
    qty: 100,
    avgPrice: 390.0,
    ltp: 420.3,
    isUp: true,
    dayChange: 1.28,
    totalChange: 7.76,
    sector: 'FMCG',
  },
  {
    symbol: 'ADANIENT',
    name: 'Adani Enterprises',
    qty: 10,
    avgPrice: 2300.0,
    ltp: 2150.3,
    isUp: false,
    dayChange: -2.15,
    totalChange: -6.5,
    sector: 'Infrastructure',
  },
];

const donutSegments = [
  { label: 'IT', percent: 32, color: '#003366' },
  { label: 'Energy', percent: 24, color: '#0080ff' },
  { label: 'Banking', percent: 22, color: '#00a86b' },
  { label: 'FMCG', percent: 14, color: '#f0b429' },
  { label: 'Other', percent: 8, color: '#8e8e93' },
];

export default function PortfolioScreen({ navigation }: any) {
  const [selectedTab, setSelectedTab] = useState('Holdings');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.primary} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.headerRow}>
            <Text style={styles.headerTitle}>Portfolio</Text>
            <View style={styles.headerRight}>
              <TouchableOpacity style={styles.iconBtn}>
                <Text style={{ fontSize: 18 }}>🔍</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.iconBtn}>
                <Text style={{ fontSize: 18 }}>🔔</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={styles.valueCard}>
          <View style={styles.valueRow}>
            <View>
              <Text style={styles.valueLabel}>Total Portfolio Value</Text>
              <Text style={styles.valueMain}>
                ₹{portfolioData.totalValue.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.valueLabel}>Day P&L</Text>
              <Text
                style={[
                  styles.plAmount,
                  { color: portfolioData.dayPL >= 0 ? Colors.green : Colors.red },
                ]}
              >
                {portfolioData.dayPL >= 0 ? '+' : ''}₹
                {portfolioData.dayPL.toLocaleString('en-IN', {
                  minimumFractionDigits: 2,
                })}
              </Text>
              <View
                style={[
                  styles.badge,
                  {
                    backgroundColor:
                      portfolioData.dayPL >= 0
                        ? Colors.greenLight
                        : Colors.redLight,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.badgeText,
                    {
                      color:
                        portfolioData.dayPL >= 0 ? Colors.green : Colors.red,
                    },
                  ]}
                >
                  {portfolioData.dayPL >= 0 ? '+' : ''}
                  {portfolioData.dayPLPercent}%
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.miniStats}>
            <View style={styles.miniStatItem}>
              <Text style={styles.miniStatLabel}>Total P&L</Text>
              <Text
                style={[
                  styles.miniStatValue,
                  {
                    color: portfolioData.totalPL >= 0 ? Colors.green : Colors.red,
                  },
                ]}
              >
                {portfolioData.totalPL >= 0 ? '+' : ''}₹
                {portfolioData.totalPL.toLocaleString('en-IN', {
                  minimumFractionDigits: 2,
                })}
              </Text>
            </View>
            <View style={styles.dividerLine} />
            <View style={styles.miniStatItem}>
              <Text style={styles.miniStatLabel}>Invested</Text>
              <Text style={styles.miniStatValue}>
                ₹
                {portfolioData.investedValue.toLocaleString('en-IN', {
                  minimumFractionDigits: 2,
                })}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.tabRow}>
          {['Holdings', 'Positions', 'Fund'].map((tab) => (
            <TouchableOpacity
              key={tab}
              activeOpacity={0.8}
              onPress={() => setSelectedTab(tab)}
              style={[
                styles.tabItem,
                selectedTab === tab && styles.activeTabItem,
              ]}
            >
              <Text
                style={[
                  styles.tabText,
                  selectedTab === tab && styles.activeTabText,
                ]}
              >
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {selectedTab === 'Holdings' && (
          <>
            <View style={styles.holdingsContainer}>
              <View style={styles.holdingHeader}>
                <Text style={styles.holdingHeaderText}>Symbol</Text>
                <Text style={[styles.holdingHeaderText, { textAlign: 'right' }]}>
                  Avg | LTP
                </Text>
                <Text style={[styles.holdingHeaderText, { textAlign: 'right' }]}>
                  P&L
                </Text>
              </View>
              {holdingList.map((stock) => {
                const pl = (stock.ltp - stock.avgPrice) * stock.qty;
                const plPercent = ((stock.ltp - stock.avgPrice) / stock.avgPrice) * 100;
                return (
                  <TouchableOpacity
                    key={stock.symbol}
                    style={styles.holdingRow}
                    onPress={() =>
                      navigation.navigate('StockDetail', {
                        symbol: stock.symbol,
                      })
                    }
                  >
                    <View style={styles.holdingNameCol}>
                      <Text style={styles.holdingSymbol}>{stock.symbol}</Text>
                      <Text style={styles.holdingQty}>Qty: {stock.qty}</Text>
                    </View>
                    <View style={styles.holdingPriceCol}>
                      <Text style={styles.holdingPrice}>{stock.avgPrice.toFixed(1)}</Text>
                      <Text style={styles.holdingLtp}>{stock.ltp.toFixed(1)}</Text>
                    </View>
                    <View style={styles.holdingPlCol}>
                      <Text
                        style={[
                          styles.holdingPl,
                          { color: pl >= 0 ? Colors.green : Colors.red },
                        ]}
                      >
                        {pl >= 0 ? '+' : ''}₹{pl.toFixed(0)}
                      </Text>
                      <View
                        style={[
                          styles.holdingBadge,
                          {
                            backgroundColor:
                              pl >= 0 ? Colors.greenLight : Colors.redLight,
                          },
                        ]}
                      >
                        <Text
                          style={[
                            styles.holdingBadgeText,
                            { color: pl >= 0 ? Colors.green : Colors.red },
                          ]}
                        >
                          {plPercent >= 0 ? '+' : ''}
                          {plPercent.toFixed(2)}%
                        </Text>
                      </View>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>

            <View style={styles.sectorCard}>
              <Text style={styles.sectionTitle}>Sector Allocation</Text>
              <View style={styles.sectorChart}>
                {donutSegments.map((seg, index) => (
                  <View
                    key={seg.label}
                    style={[
                      styles.segment,
                      {
                        backgroundColor: seg.color,
                        width: `${seg.percent}%`,
                        borderTopLeftRadius: index === 0 ? 4 : 0,
                        borderBottomLeftRadius: index === 0 ? 4 : 0,
                        borderTopRightRadius:
                          index === donutSegments.length - 1 ? 4 : 0,
                        borderBottomRightRadius:
                          index === donutSegments.length - 1 ? 4 : 0,
                      },
                    ]}
                  />
                ))}
              </View>
              <View style={styles.sectorLegend}>
                {donutSegments.map((seg) => (
                  <View key={seg.label} style={styles.legendRow}>
                    <View
                      style={[styles.legendDot, { backgroundColor: seg.color }]}
                    />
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
            <View style={styles.emptyState}>
              <Text style={{ fontSize: 36, marginBottom: 8 }}>📊</Text>
              <Text style={styles.emptyTitle}>No open positions</Text>
              <Text style={styles.emptyDesc}>
                You don\'t have any open F&O or intraday positions.
              </Text>
              <TouchableOpacity
                style={styles.emptyBtn}
                onPress={() => navigation.navigate('WatchlistTab')}
              >
                <Text style={styles.emptyBtnText}>Start Trading</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {selectedTab === 'Fund' && (
          <View style={styles.paddedCard}>
            <Text style={styles.sectionTitle}>Funds</Text>
            <View style={styles.fundRow}>
              <Text style={styles.fundLabel}>Available Balance</Text>
              <Text style={styles.fundValue}>₹1,45,678.90</Text>
            </View>
            <View style={styles.fundRow}>
              <Text style={styles.fundLabel}>Used Margin</Text>
              <Text style={styles.fundValue}>₹23,450.00</Text>
            </View>
            <View style={styles.fundRow}>
              <Text style={styles.fundLabel}>Total Balance</Text>
              <Text style={styles.fundValue}>₹1,69,128.90</Text>
            </View>
            <View style={styles.fundDivider} />
            <TouchableOpacity style={styles.fundActionBtn}>
              <Text style={styles.fundActionText}>Add Funds</Text>
            </TouchableOpacity>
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
  header: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 16,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: { color: Colors.white, fontSize: 20, fontWeight: '700' },
  headerRight: { flexDirection: 'row', gap: 12 },
  iconBtn: { padding: 4 },
  valueCard: {
    backgroundColor: Colors.cardBackground,
    borderRadius: 14,
    padding: 16,
    marginHorizontal: 12,
    marginTop: -24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  valueRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  valueLabel: { fontSize: 12, color: Colors.textLight, marginBottom: 4 },
  valueMain: { fontSize: 24, fontWeight: '700', color: Colors.text },
  plAmount: { fontSize: 16, fontWeight: '700' },
  badge: {
    marginTop: 4,
    alignSelf: 'flex-end',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  badgeText: { fontSize: 12, fontWeight: '600' },
  miniStats: {
    flexDirection: 'row',
    marginTop: 16,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  miniStatItem: { flex: 1, alignItems: 'center' },
  miniStatLabel: { fontSize: 12, color: Colors.textLight, marginBottom: 2 },
  miniStatValue: { fontSize: 14, fontWeight: '700', color: Colors.text },
  dividerLine: { width: 1, backgroundColor: Colors.border },
  tabRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 16,
    marginHorizontal: 12,
    backgroundColor: Colors.grayLight,
    borderRadius: 10,
    padding: 4,
  },
  tabItem: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  activeTabItem: { backgroundColor: Colors.primary },
  tabText: { fontSize: 14, fontWeight: '600', color: Colors.text },
  activeTabText: { color: Colors.white },
  holdingsContainer: {
    backgroundColor: Colors.cardBackground,
    borderRadius: 14,
    marginHorizontal: 12,
    marginTop: 16,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    overflow: 'hidden',
  },
  holdingHeader: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: Colors.grayLight,
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
  },
  holdingHeaderText: {
    flex: 1,
    fontSize: 11,
    fontWeight: '700',
    color: Colors.textLight,
    textTransform: 'uppercase',
  },
  holdingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  holdingNameCol: { flex: 1 },
  holdingSymbol: { fontSize: 14, fontWeight: '700', color: Colors.text },
  holdingQty: { fontSize: 11, color: Colors.textLight, marginTop: 2 },
  holdingPriceCol: { flex: 1, alignItems: 'center' },
  holdingPrice: { fontSize: 12, color: Colors.textLight },
  holdingLtp: { fontSize: 14, fontWeight: '700', color: Colors.text, marginTop: 2 },
  holdingPlCol: { flex: 1, alignItems: 'flex-end' },
  holdingPl: { fontSize: 14, fontWeight: '700' },
  holdingBadge: {
    marginTop: 2,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  holdingBadgeText: { fontSize: 11, fontWeight: '600' },
  sectorCard: {
    backgroundColor: Colors.cardBackground,
    borderRadius: 14,
    padding: 16,
    marginHorizontal: 12,
    marginTop: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 12,
  },
  sectorChart: {
    height: 12,
    borderRadius: 6,
    overflow: 'hidden',
    flexDirection: 'row',
    marginBottom: 16,
  },
  segment: { height: '100%' },
  sectorLegend: { gap: 10 },
  legendRow: { flexDirection: 'row', alignItems: 'center' },
  legendDot: { width: 10, height: 10, borderRadius: 5, marginRight: 8 },
  legendLabel: { flex: 1, fontSize: 13, color: Colors.text },
  legendValue: { fontSize: 13, fontWeight: '700', color: Colors.text },
  paddedCard: {
    backgroundColor: Colors.cardBackground,
    borderRadius: 14,
    padding: 16,
    marginHorizontal: 12,
    marginTop: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  emptyState: { alignItems: 'center', paddingVertical: 40 },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 4,
  },
  emptyDesc: {
    fontSize: 13,
    color: Colors.textLight,
    textAlign: 'center',
    marginBottom: 20,
    maxWidth: 260,
  },
  emptyBtn: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  emptyBtnText: { color: Colors.white, fontWeight: '600', fontSize: 14 },
  fundRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  fundLabel: { fontSize: 14, color: Colors.textLight },
  fundValue: { fontSize: 14, fontWeight: '700', color: Colors.text },
  fundDivider: { height: 12 },
  fundActionBtn: {
    borderWidth: 1,
    borderColor: Colors.primary,
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  fundActionText: { color: Colors.primary, fontWeight: '600', fontSize: 14 },
});
