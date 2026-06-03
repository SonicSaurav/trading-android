import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Alert,
} from 'react-native';
import Colors from '../../constants/Colors';
import { useAuthStore } from '../../store';

export default function ProfileScreen({ navigation }: any) {
  const { user, logout, fetchMe, isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (isAuthenticated) fetchMe();
  }, [isAuthenticated]);

  const initials = user ? user.username.slice(0, 2).toUpperCase() : 'U';
  const username = user?.username || 'User';
  const clientId = user ? `Client ID: ${user.id}` : 'Client ID: ---';

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.primary} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.userRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{initials}</Text>
            </View>
            <View style={styles.userInfo}>
              <Text style={styles.userName}>{username}</Text>
              <Text style={styles.userCode}>{clientId}</Text>
              <View style={styles.kycBadge}>
                <Text style={styles.kycText}>KYC VERIFIED</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.planCard}>
          <Text style={styles.planTitle}>Trade Free Youth Plan</Text>
          <Text style={styles.planDesc}>
            ₹0 brokerage for investments | ₹10 for F&O & Intraday
          </Text>
          <TouchableOpacity style={styles.upgradeBtn}>
            <Text style={styles.upgradeBtnText}>Check Plans</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.menuCard}>
          <MenuItem
            emoji="🏦"
            label=" Funds"
            onPress={() => Alert.alert('Funds', 'View fund details')}
          />
          <MenuDivider />
          <MenuItem
            emoji="📋"
            label="Reports"
            onPress={() => Alert.alert('Reports', 'View tax reports')}
          />
          <MenuDivider />
          <MenuItem
            emoji="🔔"
            label="Notifications"
            onPress={() => Alert.alert('Notifications', 'Manage preferences')}
          />
          <MenuDivider />
          <MenuItem
            emoji="⚙️"
            label="Settings"
            onPress={() => Alert.alert('Settings', 'App settings')}
          />
          <MenuDivider />
          <MenuItem
            emoji="🔒"
            label="Security Centre"
            onPress={() => Alert.alert('Security', 'Manage passwords & biometrics')}
          />
          <MenuDivider />
          <MenuItem
            emoji="🎧"
            label="Support"
            onPress={() => Alert.alert('Support', 'Contact customer care')}
          />
          <MenuDivider />
          <MenuItem
            emoji="📚"
            label="Learn"
            onPress={() => Alert.alert('Learn', 'Educational resources')}
          />
        </View>

        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={() =>
            Alert.alert('Logout', 'Are you sure you want to logout?', [
              { text: 'Cancel', style: 'cancel' },
              {
                text: 'Logout',
                style: 'destructive',
                onPress: () => {
                  logout();
                  navigation.replace('Login');
                },
              },
            ])
          }
        >
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

        <Text style={styles.version}>Kotak Neo Clone v1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function MenuItem({
  emoji,
  label,
  onPress,
}: {
  emoji: string;
  label: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      <Text style={styles.menuEmoji}>{emoji}</Text>
      <Text style={styles.menuLabel}>{label}</Text>
      <Text style={styles.menuArrow}>›</Text>
    </TouchableOpacity>
  );
}

function MenuDivider() {
  return (
    <View style={styles.menuDivider}>
      <View style={styles.dividerLine} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 24,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  userRow: { flexDirection: 'row', alignItems: 'center' },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  avatarText: { color: Colors.white, fontSize: 22, fontWeight: '700' },
  userInfo: { flex: 1 },
  userName: { color: Colors.white, fontSize: 18, fontWeight: '700' },
  userCode: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 13,
    marginTop: 2,
  },
  kycBadge: {
    marginTop: 8,
    backgroundColor: Colors.green,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  kycText: {
    color: Colors.white,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  planCard: {
    backgroundColor: Colors.cardBackground,
    borderRadius: 14,
    padding: 16,
    marginHorizontal: 12,
    marginTop: -8,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  planTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 4,
  },
  planDesc: { fontSize: 13, color: Colors.textLight, marginBottom: 12 },
  upgradeBtn: {
    borderWidth: 1,
    borderColor: Colors.primary,
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
  },
  upgradeBtnText: { color: Colors.primary, fontWeight: '600', fontSize: 14 },
  menuCard: {
    backgroundColor: Colors.cardBackground,
    borderRadius: 14,
    marginHorizontal: 12,
    marginTop: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  menuEmoji: { fontSize: 20, width: 32 },
  menuLabel: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    color: Colors.text,
  },
  menuArrow: {
    fontSize: 18,
    color: Colors.textLight,
    fontWeight: '400',
  },
  menuDivider: { paddingHorizontal: 16 },
  dividerLine: { height: 1, backgroundColor: Colors.border },
  logoutBtn: {
    backgroundColor: Colors.redLight,
    borderRadius: 12,
    marginHorizontal: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 12,
  },
  logoutText: { color: Colors.red, fontSize: 15, fontWeight: '600' },
  version: {
    textAlign: 'center',
    color: Colors.textLight,
    fontSize: 12,
    paddingBottom: 24,
  },
});
