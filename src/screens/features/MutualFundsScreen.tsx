import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, StatusBar, Switch } from 'react-native';
import Colors from '../../constants/Colors';

const categories = ['Equity', 'Debt', 'Hybrid', 'Tax Saver', 'Index'];

const funds = [
  { name: 'Kotak Equity Fund', category: 'Equity', nav: 42.54, oneYear: 18.5, threeYear: 14.2, fiveYear: 12.8, rating: 5, minSip: 500, risk: 'High' },
  { name: 'Kotak Debt Fund', category: 'Debt', nav: 12.34, oneYear: 6.5, threeYear: 7.2, fiveYear: 7.5, rating: 4, minSip: 500, risk: 'Low' },
  { name: 'Kotak Balanced Advantage', category: 'Hybrid', nav: 28.56, oneYear: 12.4, threeYear: 10.1, fiveYear: 9.8, rating: 4, minSip: 500, risk: 'Moderate' },
  { name: 'Kotak Tax Saver Fund', category: 'Tax Saver', nav: 38.92, oneYear: 15.2, threeYear: 13.5, fiveYear: 11.8, rating: 5, minSip: 500, risk: 'High' },
  { name: 'Kotak Nifty 50 Index', category: 'Index', nav: 16.78, oneYear: 16.8, threeYear: 13.4, fiveYear: 12.2, rating: 4, minSip: 100, risk: 'High' },
  { name: 'Kotak Liquid Fund', category: 'Debt', nav: 3.24, oneYear: 6.8, threeYear: 6.5, fiveYear: 6.7, rating: 5, minSip: 100, risk: 'Low' },
];

function RatingStars({ count }: { count: number }) {
  return (
    <View style={{ flexDirection: 'row', gap: 2 }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Text key={i} style={{ fontSize: 12, color: i < count ? '#f0b429' : Colors.gray }}>*</Text>
      ))}
    </View>
  );
}

export default function MutualFundsScreen({ navigation }: any) {
  const [activeCategory, setActiveCategory] = useState('Equity');
  const [sipMode, setSipMode] = useState(true);

  const filtered = activeCategory === 'Equity' ? funds : funds.filter((f) => f.category === activeCategory);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={{ fontSize: 22, color: Colors.white }}> </Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Mutual Funds</Text>
          <View style={{ width: 22 }} />
        </View>
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.modeRow}>
          <Text style={styles.modeLabel}>SIP Mode</Text>
          <Switch value={sipMode} onValueChange={setSipMode} trackColor={{ true: Colors.accent }} />
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryRow}>
          {categories.map((cat) => (
            <TouchableOpacity key={cat} onPress={() => setActiveCategory(cat)} style={[styles.categoryTab, activeCategory === cat && styles.categoryTabActive]}>
              <Text style={[styles.categoryTabText, activeCategory === cat && styles.categoryTabTextActive]}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        {filtered.map((fund) => (
          <View key={fund.name} style={styles.fundCard}>
            <View style={styles.fundHeader}>
              <View>
                <Text style={styles.fundName}>{fund.name}</Text>
                <View style={styles.riskRow}>
                  <RatingStars count={fund.rating} />
                  <Text style={styles.riskLabel}>{fund.risk}</Text>
                </View>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={styles.navValue}>Rs{fund.nav.toFixed(2)}</Text>
                <Text style={styles.navLabel}>NAV</Text>
              </View>
            </View>
            <View style={styles.returnsRow}>
              <View style={styles.returnItem}>
                <Text style={styles.returnLabel}>1Y</Text>
                <Text style={[styles.returnValue, { color: Colors.green }]}>{fund.oneYear}%</Text>
              </View>
              <View style={styles.returnItem}>
                <Text style={styles.returnLabel}>3Y</Text>
                <Text style={[styles.returnValue, { color: Colors.green }]}>{fund.threeYear}%</Text>
              </View>
              <View style={styles.returnItem}>
                <Text style={styles.returnLabel}>5Y</Text>
                <Text style={[styles.returnValue, { color: Colors.green }]}>{fund.fiveYear}%</Text>
              </View>
            </View>
            <View style={styles.fundActions}>
              <TouchableOpacity style={styles.fundActionBtn} onPress={() => navigation.navigate('SipCalculator')}>
                <Text style={styles.fundActionText}>{fund.minSip} SIP</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.fundActionBtn, { backgroundColor: Colors.primary }]}>
                <Text style={[styles.fundActionText, { color: Colors.white }]}>Invest</Text>
              </TouchableOpacity>
            </View>
          </View>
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
  modeRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12 },
  modeLabel: { fontSize: 15, fontWeight: '600', color: Colors.text },
  categoryRow: { flexDirection: 'row', paddingHorizontal: 12, gap: 8, paddingBottom: 12 },
  categoryTab: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: Colors.grayLight },
  categoryTabActive: { backgroundColor: Colors.primary },
  categoryTabText: { fontSize: 13, fontWeight: '600', color: Colors.text },
  categoryTabTextActive: { color: Colors.white },
  fundCard: { backgroundColor: Colors.cardBackground, borderRadius: 14, padding: 16, marginHorizontal: 12, marginBottom: 12, borderWidth: 1, borderColor: Colors.cardBorder },
  fundHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
  fundName: { fontSize: 15, fontWeight: '700', color: Colors.text, maxWidth: 200 },
  riskRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 4 },
  riskLabel: { fontSize: 11, color: Colors.textLight },
  navValue: { fontSize: 18, fontWeight: '700', color: Colors.text },
  navLabel: { fontSize: 11, color: Colors.textLight, marginTop: 2 },
  returnsRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, borderTopWidth: 1, borderBottomWidth: 1, borderColor: Colors.border, marginBottom: 12 },
  returnItem: { alignItems: 'center', flex: 1 },
  returnLabel: { fontSize: 11, color: Colors.textLight, marginBottom: 2 },
  returnValue: { fontSize: 14, fontWeight: '700' },
  fundActions: { flexDirection: 'row', gap: 10 },
  fundActionBtn: { flex: 1, backgroundColor: Colors.grayLight, borderRadius: 8, paddingVertical: 10, alignItems: 'center' },
  fundActionText: { fontSize: 13, fontWeight: '600', color: Colors.text },
});
