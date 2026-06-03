import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Dimensions,
  Alert,
} from 'react-native';
import Colors from '../../constants/Colors';

const { width } = Dimensions.get('window');

const timeframes = ['1D', '1W', '1M', '3M', '1Y', 'MAX'];

const stockInfo = {
  symbol: 'RELIANCE',
  name: 'Reliance Industries Ltd.',
  ltp: 2876.45,
  change: 65.95,
  changePercent: 2.34,
  isUp: true,
  exchange: 'NSE',
  dayHigh: 2880.0,
  dayLow: 2820.0,
  prevClose: 2810.5,
  open: 2825.0,
  volume: '12.5M',
  marketCap: '19.4T',
  pe: 24.5,
  dividend: 0.35,
  fiftyTwoWeekHigh: 2950.0,
  fiftyTwoWeekLow: 2180.0,
  avgVolume: '10.2M',
};

const depthData = {
  bids: [
    { price: 2876.45, qty: 500, orders: 12 },
    { price: 2876.0, qty: 1200, orders: 8 },
    { price: 2875.5, qty: 800, orders: 5 },
    { price: 2875.0, qty: 1500, orders: 15 },
    { price: 2874.5, qty: 600, orders: 3 },
  ],
  asks: [
    { price: 2876.95, qty: 400, orders: 9 },
    { price: 2877.45, qty: 700, orders: 6 },
    { price: 2877.95, qty: 1000, orders: 11 },
    { price: 2878.45, qty: 500, orders: 4 },
    { price: 2878.95, qty: 300, orders: 2 },
  ],
};

export default function StockDetailScreen({ route, navigation }: any) {
  const [activeTab, setActiveTab] = useState('Overview');
  const [selectedTimeframe, setSelectedTimeframe] = useState('1D');
  const tabs = ['Overview', 'Charts', 'Depth', 'News'];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.cardBackground} />

      <View style={styles.headerRow}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={{ fontSize: 22 }}>❮</Text>
        </TouchableOpacity>
        <View style={{ alignItems: 'center', flex: 1 }}>
          <Text style={styles.headerSymbol}>{stockInfo.symbol}</Text>
          <Text style={styles.headerName}>{stockInfo.exchange} - EQ</Text>
        </View>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <TouchableOpacity onPress={() => Alert.alert('Added to watchlist')}>
            <Text style={{ fontSize: 18 }}>⭐</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => Alert.alert('Share')}>
            <Text style={{ fontSize: 18 }}>↗</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.priceCard}>
          <Text style={styles.ltp}>{stockInfo.ltp.toFixed(2)}</Text>
          <View style={styles.changeRow}>
            <Text
              style={[
                styles.changeAmt,
                { color: stockInfo.isUp ? Colors.green : Colors.red },
              ]}
            >
              {stockInfo.isUp ? '+' : ''}
              {stockInfo.change.toFixed(2)}
            </Text>
            <Text
              style={[
                styles.changePercent,
                {
                  color: stockInfo.isUp ? Colors.green : Colors.red,
                  backgroundColor: stockInfo.isUp
                    ? Colors.greenLight
                    : Colors.redLight,
                },
              ]}
            >
              {stockInfo.isUp ? '+' : ''}
              {stockInfo.changePercent}%
            </Text>
          </View>
        </View>

        {activeTab === 'Overview' && (
          <>
            <View style={styles.infoGrid}>
              <InfoItem label="Open" value={stockInfo.open.toFixed(2)} />
              <InfoItem label="High" value={stockInfo.dayHigh.toFixed(2)} />
              <InfoItem label="Low" value={stockInfo.dayLow.toFixed(2)} />
              <InfoItem label="Prev. Close" value={stockInfo.prevClose.toFixed(2)} />
              <InfoItem label="Volume" value={stockInfo.volume} />
              <InfoItem label="Mkt Cap" value={stockInfo.marketCap} />
              <InfoItem label="P/E" value={stockInfo.pe.toString()} />
              <InfoItem label="52W High" value={stockInfo.fiftyTwoWeekHigh.toFixed(2)} />
              <InfoItem label="52W Low" value={stockInfo.fiftyTwoWeekLow.toFixed(2)} />
              <InfoItem label="Div Yield" value={`${stockInfo.dividend}%`} />
            </View>

            <View style={styles.depthCard}>
              <Text style={styles.depthTitle}>Market Depth</Text>
              <View style={styles.depthHeader}>
                <Text style={styles.depthHeaderText}>Bid Qty</Text>
                <Text style={styles.depthHeaderText}>Price</Text>
                <Text style={styles.depthHeaderText}>Ask Qty</Text>
              </View>
              {depthData.bids.map((bid, idx) => {
                const ask = depthData.asks[idx];
                const totalQty =
                  depthData.bids.reduce((a, b) => a + b.qty, 0) +
                  depthData.asks.reduce((a, b) => a + b.qty, 0);
                return (
                  <View key={idx} style={styles.depthRow}>
                    <Text style={[styles.depthQty, { color: Colors.green }]}>
                      {bid.qty}
                    </Text>
                    <View style={styles.priceBar}>
                      <View
                        style={[
                          styles.bidBar,
                          { width: `${(bid.qty / totalQty) * 500}%` },
                        ]}
                      />
                      <View style={styles.depthPriceBox}>
                        <Text style={styles.depthPrice}>
                          {bid.price.toFixed(2)}
                        </Text>
                        <Text style={styles.depthPrice}>
                          {ask.price.toFixed(2)}
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.askBar,
                          { width: `${(ask.qty / totalQty) * 500}%` },
                        ]}
                      />
                    </View>
                    <Text style={[styles.depthQty, { color: Colors.red }]}>
                      {ask.qty}
                    </Text>
                  </View>
                );
              })}
              <View style={styles.totalDepthRow}>
                <Text style={[styles.totalDepthText, { color: Colors.green }]}>
                  Total: {depthData.bids.reduce((a, b) => a + b.qty, 0).toLocaleString()}
                </Text>
                <Text style={[styles.totalDepthText, { color: Colors.red }]}>
                  Total: {depthData.asks.reduce((a, b) => a + b.qty, 0).toLocaleString()}
                </Text>
              </View>
            </View>
          </>
        )}

        {activeTab === 'Charts' && (
          <View style={styles.paddedCard}>
            <Text style={styles.sectionTitle}>Charts</Text>
            <View style={styles.chartPlaceholder}>
              <Text style={styles.chartText}>📈 TradingView Chart</Text>
              <Text style={styles.chartSub}>Interactive chart integration</Text>
            </View>

            <View style={styles.timeframeRow}>
              {timeframes.map((tf) => (
                <TouchableOpacity
                  key={tf}
                  onPress={() => setSelectedTimeframe(tf)}
                  style={[
                    styles.timeframeBtn,
                    selectedTimeframe === tf && styles.activeTimeframeBtn,
                  ]}
                >
                  <Text
                    style={[
                      styles.timeframeText,
                      selectedTimeframe === tf && styles.activeTimeframeText,
                    ]}
                  >
                    {tf}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {activeTab === 'News' && (
          <View style={styles.paddedCard}>
            <Text style={styles.sectionTitle}>Related News</Text>
            {[
              'Reliance announces new green energy initiative worth ₹75,000 Cr',
              'RIL Q4 profits beat street estimates by 8%',
              'Reliance Jio crosses 500M subscriber milestone',
            ].map((news, i) => (
              <View key={i} style={styles.newsItem}>
                <Text style={styles.newsText}>{news}</Text>
                <Text style={styles.newsTime}>{i + 2}h ago • Business Standard</Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      <View style={styles.orderFooter}>
        <TouchableOpacity
          style={[styles.footerBtn, { backgroundColor: Colors.green }]}
          onPress={() =>
            navigation.navigate('OrderPlacement', {
              symbol: stockInfo.symbol,
              ltp: stockInfo.ltp,
              type: 'BUY',
            })
          }
        >
          <Text style={styles.footerBtnText}>BUY</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.footerBtn, { backgroundColor: Colors.red }]}
          onPress={() =>
            navigation.navigate('OrderPlacement', {
              symbol: stockInfo.symbol,
              ltp: stockInfo.ltp,
              type: 'SELL',
            })
          }
        >
          <Text style={styles.footerBtnText}>SELL</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoItem}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    backgroundColor: Colors.cardBackground,
  },
  backBtn: { padding: 4, marginRight: 4 },
  headerSymbol: { fontSize: 18, fontWeight: '700', color: Colors.text },
  headerName: { fontSize: 12, color: Colors.textLight, marginTop: 2 },
  priceCard: {
    backgroundColor: Colors.cardBackground,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  ltp: { fontSize: 32, fontWeight: '800', color: Colors.text },
  changeRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6, gap: 8 },
  changeAmt: { fontSize: 16, fontWeight: '700' },
  changePercent: {
    fontSize: 13,
    fontWeight: '700',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    backgroundColor: Colors.cardBackground,
    padding: 16,
    marginHorizontal: 12,
    marginVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  infoItem: { width: '50%', marginBottom: 12 },
  infoLabel: { fontSize: 12, color: Colors.textLight, marginBottom: 2 },
  infoValue: { fontSize: 14, fontWeight: '600', color: Colors.text },
  depthCard: {
    backgroundColor: Colors.cardBackground,
    padding: 16,
    marginHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    marginBottom: 12,
  },
  depthTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 12,
  },
  depthHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  depthHeaderText: {
    flex: 1,
    fontSize: 11,
    color: Colors.textLight,
    fontWeight: '600',
    textAlign: 'center',
  },
  depthRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  depthQty: { flex: 1, fontSize: 13, fontWeight: '600', textAlign: 'center' },
  priceBar: { flex: 3, flexDirection: 'row', alignItems: 'center', position: 'relative' },
  depthPriceBox: {
    position: 'absolute',
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    zIndex: 2,
  },
  depthPrice: { fontSize: 13, fontWeight: '700', color: Colors.text, flex: 1, textAlign: 'center' },
  bidBar: { height: 4, backgroundColor: Colors.green, opacity: 0.3 },
  askBar: { height: 4, backgroundColor: Colors.red, opacity: 0.3 },
  totalDepthRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 10,
    marginTop: 4,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  totalDepthText: { fontSize: 13, fontWeight: '700' },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 12,
  },
  paddedCard: {
    backgroundColor: Colors.cardBackground,
    padding: 16,
    marginHorizontal: 12,
    marginVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  chartPlaceholder: {
    height: 200,
    backgroundColor: Colors.grayLight,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  chartText: { fontSize: 16, fontWeight: '700', color: Colors.text },
  chartSub: { fontSize: 12, color: Colors.textLight, marginTop: 4 },
  timeframeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  timeframeBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    backgroundColor: Colors.grayLight,
  },
  activeTimeframeBtn: { backgroundColor: Colors.primary },
  timeframeText: { fontSize: 12, fontWeight: '600', color: Colors.text },
  activeTimeframeText: { color: Colors.white },
  newsItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  newsText: { fontSize: 14, color: Colors.text, fontWeight: '500' },
  newsTime: { fontSize: 11, color: Colors.textLight, marginTop: 4 },
  orderFooter: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: Colors.cardBackground,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    gap: 10,
  },
  footerBtn: {
    flex: 1,
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
  },
  footerBtnText: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
