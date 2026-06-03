import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import Colors from '../../constants/Colors';

const strikes = [46500, 46600, 46700, 46800, 46900, 47000, 47100, 47200, 47300, 47400];

const optionData: Record<number, { ceLtp: number; ceOIVol: number; cePct: number; peLtp: number; peOIVol: number; pePct: number; pcr: number }> = {
  46500: { ceLtp: 342.5, ceOIVol: 12500, cePct: 1.25, peLtp: 185.2, peOIVol: 8900, pePct: -0.85, pcr: 0.71 },
  46600: { ceLtp: 275.8, ceOIVol: 9800, cePct: 2.15, peLtp: 210.5, peOIVol: 11200, pePct: 1.45, pcr: 1.14 },
  46700: { ceLtp: 215.4, ceOIVol: 15600, cePct: 3.45, peLtp: 245.8, peOIVol: 14500, pePct: 2.12, pcr: 0.93 },
  46800: { ceLtp: 165.9, ceOIVol: 18300, cePct: -1.25, peLtp: 285.4, peOIVol: 16800, pePct: 1.85, pcr: 0.92 },
  46900: { ceLtp: 120.5, ceOIVol: 21400, cePct: -2.85, peLtp: 330.2, peOIVol: 19800, pePct: 2.56, pcr: 0.92 },
  47000: { ceLtp: 85.25, ceOIVol: 28500, cePct: -4.15, peLtp: 385.9, peOIVol: 24500, pePct: 3.12, pcr: 0.86 },
  47100: { ceLtp: 55.8, ceOIVol: 32200, cePct: -5.45, peLtp: 445.5, peOIVol: 28500, pePct: 2.85, pcr: 0.88 },
  47200: { ceLtp: 32.4, ceOIVol: 19800, cePct: -6.85, peLtp: 510.8, peOIVol: 18200, pePct: 1.95, pcr: 0.92 },
  47300: { ceLtp: 18.5, ceOIVol: 12500, cePct: -8.25, peLtp: 580.4, peOIVol: 11200, pePct: 1.25, pcr: 0.90 },
  47400: { ceLtp: 9.85, ceOIVol: 8900, cePct: -9.85, peLtp: 650.2, peOIVol: 7800, pePct: 0.85, pcr: 0.88 },
};

const expiryList = ['06 Jun 2025', '13 Jun 2025', '20 Jun 2025', '27 Jun 2025'];

export default function OptionChainScreen({ navigation }: any) {
  const [selectedExpiry, setSelectedExpiry] = useState(expiryList[0]);
  const [selectedStrike, setSelectedStrike] = useState(47000);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.primary} />
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={{ fontSize: 22, color: Colors.white }}>❮</Text>
          </TouchableOpacity>
          <View style={{ alignItems: 'center', flex: 1 }}>
            <Text style={styles.headerTitle}>BANKNIFTY</Text>
            <Text style={styles.headerSub}>47,890.20 (+0.45%)</Text>
          </View>
          <TouchableOpacity>
            <Text style={{ fontSize: 18 }}>🔍</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.expiryRow}
        >
          {expiryList.map((exp) => (
            <TouchableOpacity
              key={exp}
              onPress={() => setSelectedExpiry(exp)}
              style={[
                styles.expiryTab,
                selectedExpiry === exp && styles.expiryTabActive,
              ]}
            >
              <Text
                style={[
                  styles.expiryTabText,
                  selectedExpiry === exp && styles.expiryTabActiveText,
                ]}
              >
                {exp}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.strikeTitle}>Selected Strike: {selectedStrike}</Text>

        <View style={styles.chainHeader}>
          <View style={styles.headerCol}>
            <Text style={styles.headerColText}>CALL LTP</Text>
          </View>
          <View style={[styles.headerCol, { minWidth: 80 }]} />
          <View style={styles.headerCol}>
            <Text style={styles.headerColText}>PUT LTP</Text>
          </View>
        </View>

        {strikes.map((strike) => {
          const data = optionData[strike];
          if (!data) return null;
          return (
            <TouchableOpacity
              key={strike}
              style={[
                styles.chainRow,
                strike === selectedStrike && styles.chainRowActive,
              ]}
              onPress={() => setSelectedStrike(strike)}
            >
              <View style={styles.sideCol}>
                <Text style={styles.ltpText}>{data.ceLtp.toFixed(2)}</Text>
                <Text style={[styles.changeText, { color: data.cePct >= 0 ? Colors.green : Colors.red }]}>
                  {data.cePct >= 0 ? '+' : ''}{data.cePct}%
                </Text>
                <Text style={styles.oiText}>OI: {(data.ceOIVol).toLocaleString()}</Text>
              </View>

              <View style={styles.strikeCol}>
                <Text style={styles.strikeText}>{strike.toLocaleString()}</Text>
                <Text style={styles.pcrText}>PCR: {data.pcr.toFixed(2)}</Text>
              </View>

              <View style={styles.sideCol}>
                <Text style={styles.ltpText}>{data.peLtp.toFixed(2)}</Text>
                <Text style={[styles.changeText, { color: data.pePct >= 0 ? Colors.green : Colors.red }]}>
                  {data.pePct >= 0 ? '+' : ''}{data.pePct}%
                </Text>
                <Text style={styles.oiText}>OI: {(data.peOIVol).toLocaleString()}</Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <View style={styles.footer} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 12,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  headerTitle: { color: Colors.white, fontSize: 18, fontWeight: '700' },
  headerSub: { color: 'rgba(255,255,255,0.8)', fontSize: 13, marginTop: 2 },
  expiryRow: { flexDirection: 'row', gap: 8, paddingBottom: 4 },
  expiryTab: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  expiryTabActive: { backgroundColor: Colors.white },
  expiryTabText: { fontSize: 12, color: 'rgba(255,255,255,0.9)', fontWeight: '500' },
  expiryTabActiveText: { color: Colors.primary, fontWeight: '700' },
  strikeTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  chainHeader: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: Colors.grayLight,
  },
  headerCol: { flex: 1, alignItems: 'center' },
  headerColText: { fontSize: 10, fontWeight: '700', color: Colors.textLight },
  chainRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: Colors.cardBackground,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  chainRowActive: { backgroundColor: Colors.primary + '10' },
  sideCol: { flex: 1, alignItems: 'center' },
  strikeCol: {
    minWidth: 80,
    alignItems: 'center',
    justifyContent: 'center',
  },
  strikeText: { fontSize: 14, fontWeight: '700', color: Colors.primary },
  pcrText: { fontSize: 10, color: Colors.textLight, marginTop: 2 },
  ltpText: { fontSize: 14, fontWeight: '700', color: Colors.text },
  changeText: { fontSize: 11, marginTop: 2, fontWeight: '600' },
  oiText: { fontSize: 10, color: Colors.gray, marginTop: 2 },
  footer: { height: 8 },
});
