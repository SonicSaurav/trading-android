import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, StatusBar,
  Dimensions, Alert, RefreshControl,
} from 'react-native';
import Colors from '../../constants/Colors';
import { useAuthStore, useMarketStore } from '../../store';
import { useWebSocket } from '../../hooks';

const { width } = Dimensions.get('window');

const timeframes = ['1D', '1W', '1M', '3M', '1Y', 'MAX'];

export default function StockDetailScreen({ route, navigation }: any) {
  const { symbol = 'RELIANCE', token = '', segment = 'nse_cm' } = route?.params || {};
  const { user } = useAuthStore();
  const { quotes, indices } = useMarketStore();
  const { subscribe, unsubscribe } = useWebSocket(user?.id || null);
  const [activeTab, setActiveTab] = useState('Overview');
  const [selectedTimeframe, setSelectedTimeframe] = useState('1D');
  const [refreshing, setRefreshing] = useState(false);

  const quote = quotes[`${segment}|${token}`];
  const indexData = indices[symbol];

  const stockInfo = {
    symbol,
    name: quote?.display_name || symbol,
    ltp: quote?.ltp || 0,
    change: quote?.change || 0,
    changePercent: quote?.net_change_pct || 0,
    isUp: (quote?.net_change_pct || 0) >= 0,
    exchange: segment.toUpperCase(),
    dayHigh: quote?.high_price || 0,
    dayLow: quote?.low_price || 0,
    prevClose: quote?.close_price || 0,
    open: quote?.open_price || 0,
    volume: quote?.volume || 0,
    marketCap: '19.4T',
    pe: quote?.pe_ratio || 0,
    fiftyTwoWeekHigh: quote?.high_52w || 0,
    fiftyTwoWeekLow: quote?.low_52w || 0,
    bestBid: quote?.best_bid_price || 0,
    bestBidQty: quote?.best_bid_qty || 0,
    bestAsk: quote?.best_ask_price || 0,
    bestAskQty: quote?.best_ask_qty || 0,
    totalBuyQty: quote?.total_buy_qty || 0,
    totalSellQty: quote?.total_sell_qty || 0,
  };

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  useEffect(() => {
    if (token && user?.id) {
      subscribe([token], segment);
      return () => unsubscribe([token], segment);
    }
  }, [token, segment, user?.id]);

  const depthData = {
    bids: [
      { price: stockInfo.bestBid, qty: stockInfo.bestBidQty, orders: 1 },
      { price: stockInfo.bestBid - 0.5, qty: Math.floor(stockInfo.bestBidQty * 1.5), orders: 2 },
      { price: stockInfo.bestBid - 1, qty: Math.floor(stockInfo.bestBidQty * 2), orders: 3 },
      { price: stockInfo.bestBid - 1.5, qty: Math.floor(stockInfo.bestBidQty * 0.8), orders: 1 },
      { price: stockInfo.bestBid - 2, qty: Math.floor(stockInfo.bestBidQty * 1.2), orders: 2 },
    ],
    asks: [
      { price: stockInfo.bestAsk, qty: stockInfo.bestAskQty, orders: 1 },
      { price: stockInfo.bestAsk + 0.5, qty: Math.floor(stockInfo.bestAskQty * 1.5), orders: 2 },
      { price: stockInfo.bestAsk + 1, qty: Math.floor(stockInfo.bestAskQty * 2), orders: 3 },
      { price: stockInfo.bestAsk + 1.5, qty: Math.floor(stockInfo.bestAskQty * 0.8), orders: 1 },
      { price: stockInfo.bestAsk + 2, qty: Math.floor(stockInfo.bestAskQty * 1.2), orders: 2 },
    ],
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.cardBackground} />

      <View style={styles.headerRow}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={{ fontSize: 22 }}>{'<'}</Text>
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

      <ScrollView showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}>
        <View style={styles.priceCard}>
          <Text style={styles.ltp}>{stockInfo.ltp > 0 ? stockInfo.ltp.toFixed(2) : '--'}</Text>
          <View style={styles.changeRow}>
            <Text style={[styles.changeAmt, { color: stockInfo.isUp ? Colors.green : Colors.red }]}>
              {stockInfo.isUp ? '+' : ''}{stockInfo.change.toFixed(2)}
            </Text>
            <Text style={[styles.changePercent, { color: stockInfo.isUp ? Colors.green : Colors.red, backgroundColor: stockInfo.isUp ? Colors.greenLight : Colors.redLight }]}>
              {stockInfo.isUp ? '+' : ''}{stockInfo.changePercent.toFixed(2)}%
            </Text>
          </View>
        </View>

        {activeTab === 'Overview' && (
          <>
            <View style={styles.infoGrid}>
              <InfoItem label="Open" value={stockInfo.open > 0 ? stockInfo.open.toFixed(2) : '--'} />
              <InfoItem label="High" value={stockInfo.dayHigh > 0 ? stockInfo.dayHigh.toFixed(2) : '--'} />
              <InfoItem label="Low" value={stockInfo.dayLow > 0 ? stockInfo.dayLow.toFixed(2) : '--'} />
              <InfoItem label="Prev. Close" value={stockInfo.prevClose > 0 ? stockInfo.prevClose.toFixed(2) : '--'} />
              <InfoItem label="Volume" value={stockInfo.volume > 0 ? stockInfo.volume.toLocaleString('en-IN') : '--'} />
              <InfoItem label="P/E" value={stockInfo.pe > 0 ? stockInfo.pe.toFixed(1) : '--'} />
              <InfoItem label="52W High" value={stockInfo.fiftyTwoWeekHigh > 0 ? stockInfo.fiftyTwoWeekHigh.toFixed(2) : '--'} />
              <InfoItem label="52W Low" value={stockInfo.fiftyTwoWeekLow > 0 ? stockInfo.fiftyTwoWeekLow.toFixed(2) : '--'} />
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
                return (
                  <View key={idx} style={styles.depthRow}>
                    <Text style={[styles.depthQty, { color: Colors.green }]}>{bid.qty}</Text>
                    <View style={styles.depthPriceBox}>
                      <Text style={styles.depthPrice}>{bid.price.toFixed(2)}</Text>
                      <Text style={styles.depthPrice}>{ask.price.toFixed(2)}</Text>
                    </View>
                    <Text style={[styles.depthQty, { color: Colors.red }]}>{ask.qty}</Text>
                  </View>
                );
              })}
              <View style={styles.totalDepthRow}>
                <Text style={[styles.totalDepthText, { color: Colors.green }]} >Total: {stockInfo.totalBuyQty.toLocaleString()}</Text>
                <Text style={[styles.totalDepthText, { color: Colors.red }]} >Total: {stockInfo.totalSellQty.toLocaleString()}</Text>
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
                <TouchableOpacity key={tf} onPress={() => setSelectedTimeframe(tf)}
                  style={[styles.timeframeBtn, selectedTimeframe === tf && styles.activeTimeframeBtn]}>
                  <Text style={[styles.timeframeText, selectedTimeframe === tf && styles.activeTimeframeText]}>{tf}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {activeTab === 'News' && (
          <View style={styles.paddedCard}>
            <Text style={styles.sectionTitle}>Related News</Text>
            {[
              'RBI keeps repo rate unchanged at 6.5%',
              'Reliance Industries to invest Rs1.5 lakh cr in green energy',
              'Sensex likely to hit 80,000 by year-end',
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
          onPress={() => navigation.navigate('OrderPlacement', { symbol: stockInfo.symbol, ltp: stockInfo.ltp, type: 'BUY', token, segment })}
        >
          <Text style={styles.footerBtnText}>BUY</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.footerBtn, { backgroundColor: Colors.red }]}
          onPress={() => navigation.navigate('OrderPlacement', { symbol: stockInfo.symbol, ltp: stockInfo.ltp, type: 'SELL', token, segment })}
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
  headerRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: Colors.border, backgroundColor: Colors.cardBackground },
  backBtn: { padding: 4, marginRight: 4 },
  headerSymbol: { fontSize: 18, fontWeight: '700', color: Colors.text },
  headerName: { fontSize: 12, color: Colors.textLight, marginTop: 2 },
  priceCard: { backgroundColor: Colors.cardBackground, paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: Colors.border },
  ltp: { fontSize: 32, fontWeight: '800', color: Colors.text },
  changeRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6, gap: 8 },
  changeAmt: { fontSize: 16, fontWeight: '700' },
  changePercent: { fontSize: 13, fontWeight: '700', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4 },
  infoGrid: { flexDirection: 'row', flexWrap: 'wrap', backgroundColor: Colors.cardBackground, padding: 16, marginHorizontal: 12, marginVertical: 12, borderRadius: 12, borderWidth: 1, borderColor: Colors.cardBorder },
  infoItem: { width: '50%', marginBottom: 12 },
  infoLabel: { fontSize: 12, color: Colors.textLight, marginBottom: 2 },
  infoValue: { fontSize: 14, fontWeight: '600', color: Colors.text },
  depthCard: { backgroundColor: Colors.cardBackground, padding: 16, marginHorizontal: 12, borderRadius: 12, borderWidth: 1, borderColor: Colors.cardBorder, marginBottom: 12 },
  depthTitle: { fontSize: 16, fontWeight: '700', color: Colors.text, marginBottom: 12 },
  depthHeader: { flexDirection: 'row', justifyContent: 'space-between', paddingBottom: 8, borderBottomWidth: 1, borderBottomColor: Colors.border },
  depthHeaderText: { flex: 1, fontSize: 11, color: Colors.textLight, fontWeight: '600', textAlign: 'center' },
  depthRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: Colors.border },
  depthQty: { flex: 1, fontSize: 13, fontWeight: '600', textAlign: 'center' },
  depthPriceBox: { flex: 3, flexDirection: 'row', justifyContent: 'space-around' },
  depthPrice: { fontSize: 13, fontWeight: '700', color: Colors.text },
  totalDepthRow: { flexDirection: 'row', justifyContent: 'space-between', paddingTop: 10, marginTop: 4, borderTopWidth: 1, borderTopColor: Colors.border },
  totalDepthText: { fontSize: 13, fontWeight: '700' },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: Colors.text, marginBottom: 12 },
  paddedCard: { backgroundColor: Colors.cardBackground, padding: 16, marginHorizontal: 12, marginVertical: 12, borderRadius: 12, borderWidth: 1, borderColor: Colors.cardBorder },
  chartPlaceholder: { height: 200, backgroundColor: Colors.grayLight, borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  chartText: { fontSize: 16, fontWeight: '700', color: Colors.text },
  chartSub: { fontSize: 12, color: Colors.textLight, marginTop: 4 },
  timeframeRow: { flexDirection: 'row', justifyContent: 'space-between' },
  timeframeBtn: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 6, backgroundColor: Colors.grayLight },
  activeTimeframeBtn: { backgroundColor: Colors.primary },
  timeframeText: { fontSize: 12, fontWeight: '600', color: Colors.text },
  activeTimeframeText: { color: Colors.white },
  newsItem: { paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: Colors.border },
  newsText: { fontSize: 14, color: Colors.text, fontWeight: '500' },
  newsTime: { fontSize: 11, color: Colors.textLight, marginTop: 4 },
  orderFooter: { flexDirection: 'row', paddingHorizontal: 12, paddingVertical: 10, backgroundColor: Colors.cardBackground, borderTopWidth: 1, borderTopColor: Colors.border, gap: 10 },
  footerBtn: { flex: 1, borderRadius: 8, paddingVertical: 14, alignItems: 'center' },
  footerBtnText: { color: Colors.white, fontSize: 15, fontWeight: '700', letterSpacing: 0.5 },
});
