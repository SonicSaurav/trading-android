import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import Colors from '../../constants/Colors';
import { useAuthStore } from '../../store/authStore';

export default function LoginScreen({ navigation }: any) {
  const [clientId, setClientId] = useState('');
  const [password, setPassword] = useState('');
  const { login, isLoading } = useAuthStore();

  const handleLogin = async () => {
    if (!clientId.trim() || !password.trim()) {
      Alert.alert('Error', 'Please enter username and password');
      return;
    }
    try {
      await login(clientId.trim(), password.trim());
      navigation.replace('Main');
    } catch (error: any) {
      Alert.alert('Login Failed', error?.response?.data?.detail || 'Invalid credentials');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.header}>
            <Text style={styles.logoText}>KOTAK</Text>
            <Text style={styles.neoText}>NEO</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.heading}>Welcome to Kotak Neo</Text>
            <Text style={styles.subHeading}>India's most advanced trading app</Text>

            <View style={styles.inputRow}>
              <TextInput
                style={styles.input}
                placeholder="Username"
                placeholderTextColor={Colors.gray}
                autoCapitalize="none"
                value={clientId}
                onChangeText={setClientId}
                editable={!isLoading}
              />
            </View>

            <View style={styles.inputRow}>
              <TextInput
                style={styles.input}
                placeholder="Password"
                placeholderTextColor={Colors.gray}
                secureTextEntry
                value={password}
                onChangeText={setPassword}
                editable={!isLoading}
              />
            </View>

            <TouchableOpacity style={[styles.loginBtn, isLoading && { opacity: 0.7 }]} onPress={handleLogin} disabled={isLoading}>
              <Text style={styles.loginBtnText}>{isLoading ? 'Logging in...' : 'Login'}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.forgotBtn}>
              <Text style={styles.forgotText}>Forgot Password?</Text>
            </TouchableOpacity>

            <View style={styles.dividerRow}>
              <View style={styles.line} />
              <Text style={styles.orText}>OR</Text>
              <View style={styles.line} />
            </View>

            <TouchableOpacity style={styles.secondaryBtn}>
              <Text style={styles.secondaryBtnText}>Login with Biometrics</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.secondaryBtn}>
              <Text style={styles.secondaryBtnText}>Login with MPIN</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>New to Kotak Neo?</Text>
            <TouchableOpacity>
              <Text style={styles.footerAction}>Open Demat Account</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.primary },
  scrollContent: { flexGrow: 1, justifyContent: 'center', padding: 20 },
  header: { alignItems: 'center', marginBottom: 32 },
  logoText: { color: Colors.white, fontSize: 32, fontWeight: '800', letterSpacing: 2 },
  neoText: { color: '#f0b429', fontSize: 28, fontWeight: '700', marginTop: -6, letterSpacing: 6 },
  card: { backgroundColor: Colors.white, borderRadius: 16, padding: 24, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 8, elevation: 4 },
  heading: { fontSize: 22, fontWeight: '700', color: Colors.text, textAlign: 'center' },
  subHeading: { fontSize: 14, color: Colors.gray, textAlign: 'center', marginTop: 6, marginBottom: 24 },
  inputRow: { backgroundColor: Colors.inputBackground, borderRadius: 10, marginBottom: 14, paddingHorizontal: 14, height: 50, justifyContent: 'center' },
  input: { fontSize: 16, color: Colors.inputText, flex: 1 },
  loginBtn: { backgroundColor: Colors.buttonPrimary, borderRadius: 10, height: 50, justifyContent: 'center', alignItems: 'center', marginTop: 8 },
  loginBtnText: { color: Colors.white, fontSize: 16, fontWeight: '600' },
  forgotBtn: { alignSelf: 'center', marginTop: 16 },
  forgotText: { color: Colors.accent, fontSize: 14, fontWeight: '500' },
  dividerRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 20 },
  line: { flex: 1, height: 1, backgroundColor: Colors.border },
  orText: { marginHorizontal: 12, color: Colors.gray, fontSize: 12, fontWeight: '600' },
  secondaryBtn: { backgroundColor: Colors.inputBackground, borderRadius: 10, height: 46, justifyContent: 'center', alignItems: 'center', marginTop: 10 },
  secondaryBtnText: { color: Colors.text, fontSize: 14, fontWeight: '600' },
  footer: { marginTop: 28, alignItems: 'center' },
  footerText: { color: Colors.white, fontSize: 14 },
  footerAction: { color: '#f0b429', fontSize: 14, fontWeight: '700', marginTop: 4, textDecorationLine: 'underline' },
});
