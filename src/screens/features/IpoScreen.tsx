import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';
import Colors from '../../constants/Colors';

export default function IpoScreen({ navigation }: any) {
  const [tab, setTab] = useState('Current');
  const currentIPOs = [
    { name: 'XYZ Technologies Ltd', price: 'Rs120-126', lotSize: 118, issueSize: 'Rs1,500 Cr', startDate: '05 Jun', endDate: '07 Jun', status: 'Open', gmp: '+45' },
    { name: 'ABC Pharma Ltd', price: 'Rs450-475', lotSize: 31, issueSize: 'Rs890 Cr', startDate: '03 Jun', endDate: '05 Jun', status: 'Open', gmp: '+120' },
  ];
  const upcomingIPOs = [
    { name: 'PQR Green Energy', price: 'Rs210-220', lotSize: 68, issueSize: 'Rs2,100 Cr', startDate: '10 Jun', endDate: '12 Jun', status: 'Upcoming', gmp: '+35' },
    { name: 'LMN Infra Ltd', price: 'Rs320-340', lotSize: 44, issueSize: 'Rs750 Cr', startDate: '15 Jun', endDate: '17 Jun', status: 'Upcoming', gmp: '+25' },
  ];
  const appliedIPOs = [
    { name: 'XYZ Technologies Ltd', price: 'Rs120-126', lotSize: 118, issueSize: 'Rs1,500 Cr', startDate: '05 Jun', endDate: '07 Jun', status: 'Applied', gmp: '+45' },
  ];
  const data = tab === 'Current' ? currentIPOs : tab === 'Upcoming' ? upcomingIPOs : appliedIPOs;
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={{ fontSize: 22, color: Colors.white }}>{'<'}</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>IPO</Text>
          <View style={{ width: 22 }} />
        </View>
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.tabRow}>
          {['Current', 'Upcoming', 'Applied'].map((t) => (
            <TouchableOpacity key={t} onPress={() => setTab(t)} style={[styles.tabItem, tab === t && styles.tabItemActive]}>
              <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>{t}</Text>
            </TouchableOpacity>
          ))}
        </View>
        {data.map((ipo) => (
          <View key={ipo.name} style={styles.ipoCard}>
            <View style={styles.ipoHeader}>
              <Text style={styles.ipoName}>{ipo.name}</Text>
              <View style={styles.badge}><Text style={styles.badgeText}>{ipo.status}</Text></View>
            </View>
            <View style={styles.ipoGrid}>
              <View style={styles.gridItem}><Text style={styles.gridLabel}>Price Band</Text><Text style={styles.gridValue}>{ipo.price}</Text></View>
              <View style={styles.gridItem}><Text style={styles.gridLabel}>Lot Size</Text><Text style={styles.gridValue}>{ipo.lotSize}</Text></View>
              <View style={styles.gridItem}><Text style={styles.gridLabel}>Issue Size</Text><Text style={styles.gridValue}>{ipo.issueSize}</Text></View>
              <View style={styles.gridItem}><Text style={styles.gridLabel}>GMP</Text><Text style={[styles.gridValue, { color: Colors.green }]}>{ipo.gmp}</Text></View>
            </View>
            <View style={styles.ipoFooter}>
              <Text style={styles.ipoDate}>{ipo.startDate} - {ipo.endDate}</Text>
              {tab === 'Current' && (
                <TouchableOpacity style={styles.applyBtn}><Text style={styles.applyBtnText}>Apply</Text></TouchableOpacity>
              )}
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
  tabRow: { flexDirection: 'row', paddingHorizontal: 12, paddingVertical: 12, gap: 8 },
  tabItem: { flex: 1, paddingVertical: 10, borderRadius: 8, backgroundColor: Colors.grayLight, alignItems: 'center' },
  tabItemActive: { backgroundColor: Colors.primary },
  tabText: { fontSize: 14, fontWeight: '600', color: Colors.text },
  tabTextActive: { color: Colors.white },
  ipoCard: { backgroundColor: Colors.cardBackground, borderRadius: 14, padding: 16, marginHorizontal: 12, marginBottom: 12, borderWidth: 1, borderColor: Colors.cardBorder },
  ipoHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  ipoName: { fontSize: 16, fontWeight: '700', color: Colors.text, flex: 1 },
  badge: { backgroundColor: Colors.greenLight, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  badgeText: { fontSize: 11, fontWeight: '700', color: Colors.green },
  ipoGrid: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 12 },
  gridItem: { width: '50%', marginBottom: 10 },
  gridLabel: { fontSize: 12, color: Colors.textLight, marginBottom: 2 },
  gridValue: { fontSize: 14, fontWeight: '600', color: Colors.text },
  ipoFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderTopWidth: 1, borderTopColor: Colors.border, paddingTop: 10 },
  ipoDate: { fontSize: 12, color: Colors.textLight },
  applyBtn: { backgroundColor: Colors.primary, paddingHorizontal: 20, paddingVertical: 8, borderRadius: 8 },
  applyBtnText: { color: Colors.white, fontSize: 13, fontWeight: '700' },
});
