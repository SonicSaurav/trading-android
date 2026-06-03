import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  StatusBar,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import Colors from '../../constants/Colors';

export default function OrderPlacementScreen({ route, navigation }: any) {
  const {
    symbol = 'RELIANCE',
    ltp = 2876.45,
    type = 'BUY',
  } = route?.params || {};

  const [orderType, setOrderType] = useState('CNC');
  const [quantity, setQuantity] = useState('10');
  const [price, setPrice] = useState(ltp.toString());
  const [isLimit, setIsLimit] = useState(false);
  const [isStopLoss, setIsStopLoss] = useState(false);
  const [stopLossPrice, setStopLossPrice] = useState('');

  const totalValue = parseFloat(quantity || '0') * parseFloat(price || '0');

  const handlePlaceOrder = () => {
    if (!quantity || parseInt(quantity) <= 0) {
      Alert.alert('Error', 'Please enter a valid quantity');
      return;
    }
    Alert.alert(
      'Confirm Order',
      `${type} ${quantity} shares of ${symbol} @ ₹${price}\nTotal: ₹${totalValue.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Confirm',
          onPress: () => {
            Alert.alert('Success', 'Order placed successfully!', [
              { text: 'OK', onPress: () => navigation.goBack() },
            ]);
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.cardBackground} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.headerRow}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Text style={{ fontSize: 22 }}>❮</Text>
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Place Order</Text>
            <Text style={styles.headerSymbol}>{symbol}</Text>
          </View>

          <View style={styles.infoBanner}>
            <View>
              <Text style={styles.infoLabel}>LTP</Text>
              <Text style={styles.infoValue}>{ltp.toFixed(2)}</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.infoLabel}>Available Margin</Text>
              <Text style={styles.infoValue}>₹1,45,678.90</Text>
            </View>
          </View>

          <View style={styles.card}>
            <View style={styles.sideRow}>
              <TouchableOpacity
                style={[
                  styles.sideBtn,
                  type === 'BUY' && styles.buyActive,
                ]}
                onPress={() => {}}
              >
                <Text
                  style={[
                    styles.sideBtnText,
                    type === 'BUY' && { color: Colors.white },
                  ]}
                >
                  BUY
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.sideBtn,
                  type === 'SELL' && styles.sellActive,
                ]}
                onPress={() => {}}
              >
                <Text
                  style={[
                    styles.sideBtnText,
                    type === 'SELL' && { color: Colors.white },
                  ]}
                >
                  SELL
                </Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.label}>Product Type</Text>
            <View style={styles.productRow}>
              {['CNC', 'MIS', 'NRML'].map((p) => (
                <TouchableOpacity
                  key={p}
                  onPress={() => setOrderType(p)}
                  style={[
                    styles.productBtn,
                    orderType === p && styles.productActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.productText,
                      orderType === p && styles.productActiveText,
                    ]}
                  >
                    {p}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.label}>Quantity</Text>
            <View style={styles.stepper}>
              <TouchableOpacity
                style={styles.stepBtn}
                onPress={() => {
                  const q = parseInt(quantity || '1') - 1;
                  if (q >= 1) setQuantity(q.toString());
                }}
              >
                <Text style={styles.stepText}>−</Text>
              </TouchableOpacity>
              <TextInput
                style={styles.qtyInput}
                keyboardType="number-pad"
                value={quantity}
                onChangeText={setQuantity}
              />
              <TouchableOpacity
                style={styles.stepBtn}
                onPress={() => {
                  const q = parseInt(quantity || '0') + 1;
                  setQuantity(q.toString());
                }}
              >
                <Text style={styles.stepText}>+</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.priceToggleRow}>
              <View style={styles.toggleGroup}>
                <TouchableOpacity
                  style={[
                    styles.priceToggle,
                    !isLimit && styles.priceToggleActive,
                  ]}
                  onPress={() => {
                    setIsLimit(false);
                    setPrice(ltp.toString());
                  }}
                >
                  <Text
                    style={[
                      styles.priceToggleText,
                      !isLimit && styles.priceToggleActiveText,
                    ]}
                  >
                    Market
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.priceToggle,
                    isLimit && styles.priceToggleActive,
                  ]}
                  onPress={() => setIsLimit(true)}
                >
                  <Text
                    style={[
                      styles.priceToggleText,
                      isLimit && styles.priceToggleActiveText,
                    ]}
                  >
                    Limit
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            <Text style={styles.label}>Price (₹)</Text>
            <TextInput
              style={styles.input}
              keyboardType="decimal-pad"
              value={price}
              onChangeText={setPrice}
              editable={isLimit}
              placeholder="0.00"
              placeholderTextColor={Colors.gray}
            />

            <View style={styles.swRow}>
              <Text style={styles.label}>Stop Loss</Text>
              <TouchableOpacity
                style={[styles.sw, isStopLoss && styles.swActive]}
                onPress={() => setIsStopLoss(!isStopLoss)}
              >
                <View style={[styles.swThumb, isStopLoss && styles.swThumbActive]} />
              </TouchableOpacity>
            </View>

            {isStopLoss && (
              <>
                <Text style={styles.label}>Trigger Price</Text>
                <TextInput
                  style={styles.input}
                  keyboardType="decimal-pad"
                  value={stopLossPrice}
                  onChangeText={setStopLossPrice}
                  placeholder="0.00"
                  placeholderTextColor={Colors.gray}
                />
              </>
            )}

            <View style={styles.summary}>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Total Value</Text>
                <Text style={styles.summaryValue}>
                  ₹{totalValue.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Brokerage</Text>
                <Text style={styles.summaryValue}>₹10.00</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>STT/CTT</Text>
                <Text style={styles.summaryValue}>₹14.38</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>GST</Text>
                <Text style={styles.summaryValue}>₹4.39</Text>
              </View>
              <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>Total Charges</Text>
                <Text style={styles.totalValue}>₹28.77</Text>
              </View>
            </View>

            <TouchableOpacity
              style={[
                styles.placeOrderBtn,
                { backgroundColor: type === 'BUY' ? Colors.green : Colors.red },
              ]}
              onPress={handlePlaceOrder}
            >
              <Text style={styles.placeOrderBtnText}>{type} {quantity} Shares</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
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
    justifyContent: 'space-between',
  },
  headerTitle: { fontSize: 17, fontWeight: '700', color: Colors.text, flex: 1, textAlign: 'center' },
  headerSymbol: { fontSize: 14, fontWeight: '600', color: Colors.primary },
  infoBanner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: Colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  infoLabel: { fontSize: 11, color: 'rgba(255,255,255,0.7)' },
  infoValue: { fontSize: 15, color: Colors.white, fontWeight: '700', marginTop: 2 },
  card: {
    backgroundColor: Colors.cardBackground,
    padding: 16,
    borderRadius: 14,
    margin: 12,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  sideRow: {
    flexDirection: 'row',
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  sideBtn: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: Colors.grayLight,
  },
  buyActive: { backgroundColor: Colors.green },
  sellActive: { backgroundColor: Colors.red },
  sideBtnText: { fontSize: 14, fontWeight: '700', color: Colors.text },
  label: { fontSize: 13, fontWeight: '600', color: Colors.textLight, marginBottom: 8 },
  productRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  productBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    backgroundColor: Colors.grayLight,
  },
  productActive: { backgroundColor: Colors.primary },
  productText: { fontSize: 13, fontWeight: '600', color: Colors.text },
  productActiveText: { color: Colors.white },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  stepBtn: {
    width: 40,
    height: 40,
    backgroundColor: Colors.grayLight,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepText: { fontSize: 20, fontWeight: '700', color: Colors.text },
  qtyInput: {
    flex: 1,
    height: 44,
    backgroundColor: Colors.inputBackground,
    borderRadius: 8,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
  },
  priceToggleRow: { marginBottom: 16 },
  toggleGroup: { flexDirection: 'row', gap: 8 },
  priceToggle: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    backgroundColor: Colors.grayLight,
  },
  priceToggleActive: { backgroundColor: Colors.primary },
  priceToggleText: { fontSize: 13, fontWeight: '600', color: Colors.text },
  priceToggleActiveText: { color: Colors.white },
  input: {
    backgroundColor: Colors.inputBackground,
    borderRadius: 8,
    height: 46,
    paddingHorizontal: 12,
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 16,
  },
  swRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  sw: {
    width: 44,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.grayLight,
    padding: 2,
  },
  swActive: { backgroundColor: Colors.primary },
  swThumb: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.white,
  },
  swThumbActive: { marginLeft: 20 },
  summary: {
    backgroundColor: Colors.grayLight,
    borderRadius: 10,
    padding: 14,
    marginTop: 4,
    marginBottom: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  summaryLabel: { fontSize: 13, color: Colors.textLight },
  summaryValue: { fontSize: 13, fontWeight: '600', color: Colors.text },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: 10,
    marginTop: 6,
  },
  totalLabel: { fontSize: 14, fontWeight: '700', color: Colors.text },
  totalValue: { fontSize: 14, fontWeight: '700', color: Colors.text },
  placeOrderBtn: {
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  placeOrderBtnText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
