import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, StatusBar, TextInput, Alert } from 'react-native';
import Colors from '../../constants/Colors';

export default function SipCalculatorScreen({ navigation }: any) {
  const [monthlyInvestment, setMonthlyInvestment] = useState('5000');
  const [expectedReturn, setExpectedReturn] = useState('12');
  const [years, setYears] = useState('10');
  const P = parseFloat(monthlyInvestment)||0;
  const r = (parseFloat(expectedReturn)||0)/100/12;
  const n = (parseFloat(years)||0)*12;
  const totalInvested = P*n;
  const futureValue = r===0 ? totalInvested : P*((Math.pow(1+r,n)-1)/r)*(1+r);
  const estimatedReturns = futureValue - totalInvested;
  const presets = [
    { label: '500', value: '500' },
    { label: '1,000', value: '1000' },
    { label: '2,500', value: '2500' },
    { label: '5,000', value: '5000' },
    { label: '10,000', value: '10000' },
    { label: '25,000', value: '25000' },
  ];
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={{ fontSize: 22, color: Colors.white }}>{'<'} </Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>SIP Calculator</Text>
          <View style={{ width: 22 }} />
        </View>
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.resultCard}>
          <View style={styles.resultGrid}>
            <View style={styles.resultItem}>
              <Text style={styles.resultLabel}>Invested</Text>
              <Text style={styles.resultValue}>Rs{totalInvested.toLocaleString('en-IN')}</Text>
            </View>
            <View style={styles.resultItem}>
              <Text style={styles.resultLabel}>Est. Returns</Text>
              <Text style={[styles.resultValue, { color: Colors.green }]}>Rs{estimatedReturns.toLocaleString('en-IN')}</Text>
            </View>
          </View>
          <View style={[styles.resultItem, { marginTop: 8 }]}>
            <Text style={styles.resultLabel}>Total Value</Text>
            <Text style={styles.totalValue}>Rs{futureValue.toLocaleString('en-IN')}</Text>
          </View>
        </View>
        <View style={styles.card}>
          <Text style={styles.label}>Monthly Investment</Text>
          <TextInput style={styles.input} keyboardType="number-pad" value={monthlyInvestment} onChangeText={setMonthlyInvestment} />
          <View style={styles.presetRow}>
            {presets.map((p) => (
              <TouchableOpacity key={p.label} style={styles.presetBtn} onPress={() => setMonthlyInvestment(p.value)}>
                <Text style={styles.presetText}>Rs{p.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={styles.label}>Expected Return (% p.a)</Text>
          <TextInput style={styles.input} keyboardType="number-pad" value={expectedReturn} onChangeText={setExpectedReturn} />
          <Text style={styles.label}>Duration (Years)</Text>
          <TextInput style={styles.input} keyboardType="number-pad" value={years} onChangeText={setYears} />
          <TouchableOpacity style={styles.investBtn} onPress={() => Alert.alert('SIP', 'Starting SIP for Rs' + monthlyInvestment)}>
            <Text style={styles.investBtnText}>Start SIP</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { backgroundColor: Colors.primary, paddingHorizontal: 16, paddingTop: 12, paddingBottom: 16, borderBottomLeftRadius: 20, borderBottomRightRadius: 20 },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headerTitle: { color: Colors.white, fontSize: 20, fontWeight: '700' },
  resultCard: { backgroundColor: Colors.primary, borderRadius: 14, padding: 16, margin: 12, marginTop: 4 },
  resultGrid: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  resultItem: { flex: 1 },
  resultLabel: { fontSize: 12, color: 'rgba(255,255,255,0.75)', marginBottom: 2 },
  resultValue: { fontSize: 16, fontWeight: '700', color: Colors.white },
  totalValue: { fontSize: 28, fontWeight: '800', color: Colors.white },
  card: { backgroundColor: Colors.cardBackground, borderRadius: 14, padding: 16, marginHorizontal: 12, marginBottom: 24, borderWidth: 1, borderColor: Colors.cardBorder },
  label: { fontSize: 13, fontWeight: '600', color: Colors.textLight, marginBottom: 8, marginTop: 12 },
  input: { backgroundColor: Colors.inputBackground, borderRadius: 8, height: 46, paddingHorizontal: 12, fontSize: 16, fontWeight: '600', color: Colors.text },
  presetRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10, marginBottom: 6 },
  presetBtn: { backgroundColor: Colors.grayLight, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },
  presetText: { fontSize: 12, fontWeight: '600', color: Colors.text },
  investBtn: { backgroundColor: Colors.green, borderRadius: 10, paddingVertical: 14, alignItems: 'center', marginTop: 16 },
  investBtnText: { color: Colors.white, fontSize: 16, fontWeight: '700' },
});
