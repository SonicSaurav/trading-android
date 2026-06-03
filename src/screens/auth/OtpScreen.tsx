import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, StatusBar, KeyboardAvoidingView, Platform } from 'react-native';
import Colors from '../../constants/Colors';

export default function OtpScreen({ navigation }: any) {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const refs = useRef<(TextInput | null)[]>([]);
  const [timer, setTimer] = useState(30);
  useEffect(() => {
    const interval = setInterval(() => setTimer((t) => (t > 0 ? t - 1 : 0)), 1000);
    return () => clearInterval(interval);
  }, []);
  const handleChange = (text: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);
    if (text && index < 5) refs.current[index + 1]?.focus();
    if (newOtp.join('').length === 6) setTimeout(() => navigation.replace('Main'), 400);
  };
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1, justifyContent: 'center', padding: 24 }}>
        <View style={styles.header}>
          <Text style={styles.logoText}>KOTAK</Text>
          <Text style={styles.neoText}>NEO</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.heading}>Enter OTP</Text>
          <Text style={styles.subHeading}>Enter the 6-digit code sent to your registered mobile number</Text>
          <View style={styles.otpRow}>
            {otp.map((digit, index) => (
              <TextInput key={index} ref={(r) => { refs.current[index] = r; }} style={styles.otpBox} maxLength={1} keyboardType="number-pad" value={digit} onChangeText={(text) => handleChange(text, index)} secureTextEntry />
            ))}
          </View>
          <TouchableOpacity style={styles.loginBtn} onPress={() => navigation.replace('Main')}>
            <Text style={styles.loginBtnText}>Verify & Login</Text>
          </TouchableOpacity>
          {timer > 0 ? (
            <Text style={styles.timerText}>Resend OTP in {timer}s</Text>
          ) : (
            <TouchableOpacity style={styles.forgotBtn}>
              <Text style={styles.forgotText}>Resend OTP</Text>
            </TouchableOpacity>
          )}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.primary },
  header: { alignItems: 'center', marginBottom: 32 },
  logoText: { color: Colors.white, fontSize: 32, fontWeight: '800', letterSpacing: 2 },
  neoText: { color: '#f0b429', fontSize: 28, fontWeight: '700', marginTop: -6, letterSpacing: 6 },
  card: { backgroundColor: Colors.white, borderRadius: 16, padding: 24, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 8, elevation: 4 },
  heading: { fontSize: 22, fontWeight: '700', color: Colors.text, textAlign: 'center' },
  subHeading: { fontSize: 14, color: Colors.gray, textAlign: 'center', marginTop: 6, marginBottom: 24 },
  otpRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24, gap: 8 },
  otpBox: { width: 48, height: 56, backgroundColor: Colors.inputBackground, borderRadius: 10, textAlign: 'center', fontSize: 20, fontWeight: '700', color: Colors.text },
  loginBtn: { backgroundColor: Colors.buttonPrimary, borderRadius: 10, height: 50, justifyContent: 'center', alignItems: 'center' },
  loginBtnText: { color: Colors.white, fontSize: 16, fontWeight: '600' },
  forgotBtn: { alignSelf: 'center', marginTop: 16 },
  forgotText: { color: Colors.accent, fontSize: 14, fontWeight: '500' },
  timerText: { color: Colors.gray, fontSize: 14, textAlign: 'center', marginTop: 16 },
});
