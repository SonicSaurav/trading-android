import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';
import Colors from '../../constants/Colors';

const indices = [
  { name: 'NIFTY 50', value: '22,456.80', change: '+0.45%', isUp: true, open: '22,345.20', high: '22,480.50', low: '22,310.00', prevClose: '22,356.40', pe: 22.5, divY: 1.25 },
  { name: 'SENSEX', value: '73,120.50', change: '+0.38%', isUp: true, open: '72,890.20', high: '73,210.80', low: '72,750.00', prevClose: '72,842.10', pe: 23.1, divY: 1.32 },
  { name: 'BANKNIFTY', value: '47,890.20', change: '-0.12%', isUp: false, open: '48,050.00', high: '48,120.50', low: '47,680.00', prevClose: '47,948.50', pe: 18.4, divY: 0.95 },
  { name: 'FINNIFTY', value: '19,780.40', change: '+0.67%', isUp: true, open: '19,650.00', high: '19,820.00', low: '19,580.00', prevClose: '19,648.80', pe: 25.2, divY: 1.45 },
  { name: 'NIFTY IT', value: '35,450.20', change: '+1.12%', isUp: true, open: '35,100.50', high: '35,500.00', low: '34,950.00', prevClose: '35,057.80', pe: 28.6, divY: 0.85 },
  { name: 'NIFTY PHARMA', value: '16,890.50', change: '-0.45%', isUp: false, open: '16,960.00', high: '17,020.00', low: '16,780.00', prevClose: '16,966.30', pe: 32.4, divY: 1.05 },
];

export default function MarketIndicesScreen({ navigation }: any) {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={{ fontSize: 22, color: Colors.white }}>{'<'} </Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Market Indices</Text>
          <View style={{ width: 22 }} />
        </View>
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        {indices.map((index) => (
          <TouchableOpacity key={index.name} style={styles.indexCard}>
            <View style={styles.indexHeader}>
              <Text style={styles.indexName}>{index.name}</Text>
              <View style={styles.changeBadge}>
                <Text style={[styles.changeText, { color: index.isUp ? Colors.green : Colors.red }]}>{index.change}</Text>
              </View>
            </View>
            <Text style={styles.indexValue}>{index.value}</Text>
            <View style={styles.indexGrid}>
              <View style={styles.indexItem}><Text style={styles.indexLabel}>Open</Text><Text style={styles.indexVal}>{index.open}</Text></View>
              <View style={styles.indexItem}><Text style={styles.indexLabel}>High</Text><Text style={styles.indexVal}>{index.high}</Text></View>
              <View style={styles.indexItem}><Text style={styles.indexLabel}>Low</Text><Text style={styles.indexVal}>{index.low}</Text></View>
              <View style={styles.indexItem}><Text style={styles.indexLabel}>Prev Close</Text><Text style={styles.indexVal}>{index.prevClose}</Text></View>
              <View style={styles.indexItem}><Text style={styles.indexLabel}>P/E</Text><Text style={styles.indexVal}>{index.pe}</Text></View>
              <View style={styles.indexItem}><Text style={styles.indexLabel}>Div Yld</Text><Text style={styles.indexVal}>{index.divY}%</Text></View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { backgroundColor: Colors.primary, paddingHorizontal: 16, paddingTop: 12, paddingBottom: 16, borderBottomLeftRadius: 20, borderBottomRightRadius: 20 },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headerTitle: { color: Colors.white, fontSize: 20, fontWeight: '700' },
  indexCard: { backgroundColor: Colors.cardBackground, borderRadius: 14, padding: 16, marginHorizontal: 12, marginBottom: 12, borderWidth: 1, borderColor: Colors.cardBorder },
  indexHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  indexName: { fontSize: 16, fontWeight: '700', color: Colors.text, flex: 1 },
  changeBadge: { backgroundColor: Colors.grayLight, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4 },
  changeText: { fontSize: 13, fontWeight: '700' },
  indexValue: { fontSize: 24, fontWeight: '800', color: Colors.text, marginBottom: 10 },
  indexGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  indexItem: { width: '33.33%', marginBottom: 8 },
  indexLabel: { fontSize: 11, color: Colors.textLight },
  indexVal: { fontSize: 13, fontWeight: '600', color: Colors.text },
});
