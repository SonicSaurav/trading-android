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

const orderTypes = ['All', 'Executed', 'Pending', 'Cancelled', 'Rejected'];

const allOrders = [
  {
    id: 'O-784512',
    symbol: 'RELIANCE',
    type: 'BUY',
    qty: 10,
    price: 2875.0,
    status: 'Executed',
    date: '02 Jun 2025, 10:45 AM',
    exchange: 'NSE',
    product: 'CNC',
  },
  {
    id: 'O-784513',
    symbol: 'TCS',
    type: 'SELL',
    qty: 5,
    price: 3880.0,
    status: 'Executed',
    date: '02 Jun 2025, 11:15 AM',
    exchange: 'NSE',
    product: 'CNC',
  },
  {
    id: 'O-784514',
    symbol: 'BANKNIFTY 47000 CE',
    type: 'BUY',
    qty: 25,
    price: 245.5,
    status: 'Pending',
    date: '02 Jun 2025, 01:30 PM',
    exchange: 'NFO',
    product: 'NRML',
  },
  {
    id: 'O-784515',
    symbol: 'INFY',
    type: 'BUY',
    qty: 20,
    price: 1535.0,
    status: 'Cancelled',
    date: '01 Jun 2025, 09:45 AM',
    exchange: 'NSE',
    product: 'CNC',
  },
  {
    id: 'O-784516',
    symbol: 'HDFCBANK',
    type: 'SELL',
    qty: 15,
    price: 1450.0,
    status: 'Executed',
    date: '31 May 2025, 03:20 PM',
    exchange: 'NSE',
    product: 'CNC',
  },
  {
    id: 'O-784517',
    symbol: 'NIFTY 22500 CE',
    type: 'BUY',
    qty: 50,
    price: 185.2,
    status: 'Rejected',
    date: '31 May 2025, 10:10 AM',
    exchange: 'NFO',
    product: 'MIS',
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Executed':
      return Colors.green;
    case 'Pending':
      return Colors.warning;
    case 'Cancelled':
    case 'Rejected':
      return Colors.red;
    default:
      return Colors.gray;
  }
};

export default function OrdersScreen({ navigation }: any) {
  const [selectedType, setSelectedType] = useState('All');

  const filteredOrders =
    selectedType === 'All'
      ? allOrders
      : allOrders.filter((o) => o.status === selectedType);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.primary} />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Orders</Text>
        <TouchableOpacity style={styles.iconBtn}>
          <Text style={{ fontSize: 18 }}>🔍</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.tabRow}>
          {orderTypes.map((type) => (
            <TouchableOpacity
              key={type}
              onPress={() => setSelectedType(type)}
              activeOpacity={0.8}
              style={[
                styles.tabItem,
                selectedType === type && styles.activeTabItem,
              ]}
            >
              <Text
                style={[
                  styles.tabText,
                  selectedType === type && styles.activeTabText,
                ]}
              >
                {type}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.ordersList}>
          {filteredOrders.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={{ fontSize: 36, marginBottom: 8 }}>📭</Text>
              <Text style={styles.emptyTitle}>No orders found</Text>
              <Text style={styles.emptyDesc}>
                You have no {selectedType.toLowerCase()} orders.
              </Text>
            </View>
          ) : (
            filteredOrders.map((order) => (
              <View key={order.id} style={styles.orderCard}>
                <View style={styles.orderHeader}>
                  <View>
                    <Text style={styles.orderSymbol}>{order.symbol}</Text>
                    <Text style={styles.orderExchange}>
                      {order.exchange} • {order.product}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.statusBadge,
                      {
                        backgroundColor: getStatusColor(order.status) + '1A',
                        borderColor: getStatusColor(order.status) + '33',
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.statusText,
                        { color: getStatusColor(order.status) },
                      ]}
                    >
                      {order.status}
                    </Text>
                  </View>
                </View>

                <View style={styles.orderDetails}>
                  <View style={styles.detailCol}>
                    <Text style={styles.detailLabel}>Side</Text>
                    <Text
                      style={[
                        styles.detailValue,
                        {
                          color:
                            order.type === 'BUY' ? Colors.green : Colors.red,
                        },
                      ]}
                    >
                      {order.type}
                    </Text>
                  </View>
                  <View style={styles.detailCol}>
                    <Text style={styles.detailLabel}>Qty</Text>
                    <Text style={styles.detailValue}>{order.qty}</Text>
                  </View>
                  <View style={styles.detailCol}>
                    <Text style={styles.detailLabel}>Price</Text>
                    <Text style={styles.detailValue}>₹{order.price}</Text>
                  </View>
                  <View style={styles.detailCol}>
                    <Text style={styles.detailLabel}>Value</Text>
                    <Text style={styles.detailValue}>
                      ₹{(order.price * order.qty).toLocaleString('en-IN')}
                    </Text>
                  </View>
                </View>

                <View style={styles.orderFooter}>
                  <Text style={styles.orderDate}>{order.date}</Text>
                  <View style={styles.orderActions}>
                    {order.status === 'Pending' && (
                      <TouchableOpacity style={styles.actionBtn}>
                        <Text style={styles.actionBtnText}>Cancel</Text>
                      </TouchableOpacity>
                    )}
                    <TouchableOpacity style={styles.actionBtn}>
                      <Text style={styles.actionBtnText}>Details</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            ))
          )}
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
    paddingBottom: 16,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: { color: Colors.white, fontSize: 20, fontWeight: '700' },
  iconBtn: { padding: 4 },
  tabRow: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    paddingVertical: 12,
    gap: 8,
  },
  tabItem: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: Colors.grayLight,
  },
  activeTabItem: { backgroundColor: Colors.primary },
  tabText: { fontSize: 12, fontWeight: '600', color: Colors.textLight },
  activeTabText: { color: Colors.white },
  ordersList: {
    paddingHorizontal: 12,
    paddingBottom: 24,
    gap: 12,
  },
  orderCard: {
    backgroundColor: Colors.cardBackground,
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    marginBottom: 12,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  orderSymbol: { fontSize: 15, fontWeight: '700', color: Colors.text },
  orderExchange: { fontSize: 11, color: Colors.textLight, marginTop: 2 },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
  },
  statusText: { fontSize: 11, fontWeight: '700' },
  orderDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: Colors.border,
  },
  detailCol: { alignItems: 'center', flex: 1 },
  detailLabel: { fontSize: 11, color: Colors.textLight, marginBottom: 4 },
  detailValue: { fontSize: 14, fontWeight: '600', color: Colors.text },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  orderDate: { fontSize: 11, color: Colors.textLight },
  orderActions: { flexDirection: 'row', gap: 8 },
  actionBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: Colors.grayLight,
  },
  actionBtnText: { fontSize: 12, fontWeight: '600', color: Colors.text },
  emptyState: { alignItems: 'center', paddingVertical: 60 },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 4,
  },
  emptyDesc: { fontSize: 13, color: Colors.textLight },
});
