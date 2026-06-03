import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text } from 'react-native';
import Colors from '../constants/Colors';
import LoginScreen from '../screens/auth/LoginScreen';
import OtpScreen from '../screens/auth/OtpScreen';
import DashboardScreen from '../screens/main/DashboardScreen';
import PortfolioScreen from '../screens/main/PortfolioScreen';
import OrdersScreen from '../screens/main/OrdersScreen';
import ProfileScreen from '../screens/main/ProfileScreen';
import MarketWatchScreen from '../screens/trading/MarketWatchScreen';
import StockDetailScreen from '../screens/trading/StockDetailScreen';
import OrderPlacementScreen from '../screens/trading/OrderPlacementScreen';
import OptionChainScreen from '../screens/trading/OptionChainScreen';
import IpoScreen from '../screens/features/IpoScreen';
import MutualFundsScreen from '../screens/features/MutualFundsScreen';
import SipCalculatorScreen from '../screens/features/SipCalculatorScreen';
import MarketIndicesScreen from '../screens/features/MarketIndicesScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function HomeIcon({ color }: { color: string }) {
  return (
    <View style={{ alignItems: 'center' }}>
      <Text style={{ color, fontSize: 18 }}>Home</Text>
    </View>
  );
}
function PortfolioIcon({ color }: { color: string }) {
  return (
    <View style={{ alignItems: 'center' }}>
      <Text style={{ color, fontSize: 18 }}>Port</Text>
    </View>
  );
}
function WatchlistIcon({ color }: { color: string }) {
  return (
    <View style={{ alignItems: 'center' }}>
      <Text style={{ color, fontSize: 18 }}>Watch</Text>
    </View>
  );
}
function OrdersIcon({ color }: { color: string }) {
  return (
    <View style={{ alignItems: 'center' }}>
      <Text style={{ color, fontSize: 18 }}>Order</Text>
    </View>
  );
}
function AccountIcon({ color }: { color: string }) {
  return (
    <View style={{ alignItems: 'center' }}>
      <Text style={{ color, fontSize: 18 }}>Acct</Text>
    </View>
  );
}

function BottomTabs() {
  return (
    <Tab.Navigator screenOptions={{
      tabBarActiveTintColor: Colors.primary,
      tabBarInactiveTintColor: Colors.gray,
      tabBarStyle: { backgroundColor: Colors.bottomNavBg, borderTopColor: Colors.border, borderTopWidth: 1, height: 64, paddingBottom: 8, paddingTop: 4 },
      headerShown: false,
    }}>
      <Tab.Screen name="HomeTab" component={DashboardScreen} options={{ tabBarLabel: 'Home', tabBarIcon: HomeIcon }} />
      <Tab.Screen name="PortfolioTab" component={PortfolioScreen} options={{ tabBarLabel: 'Portfolio', tabBarIcon: PortfolioIcon }} />
      <Tab.Screen name="WatchlistTab" component={MarketWatchScreen} options={{ tabBarLabel: 'Watchlist', tabBarIcon: WatchlistIcon }} />
      <Tab.Screen name="OrdersTab" component={OrdersScreen} options={{ tabBarLabel: 'Orders', tabBarIcon: OrdersIcon }} />
      <Tab.Screen name="Account" component={ProfileScreen} options={{ tabBarLabel: 'Account', tabBarIcon: AccountIcon }} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Otp" component={OtpScreen} />
        <Stack.Screen name="Main" component={BottomTabs} />
        <Stack.Screen name="StockDetail" component={StockDetailScreen} />
        <Stack.Screen name="OrderPlacement" component={OrderPlacementScreen} />
        <Stack.Screen name="OptionChain" component={OptionChainScreen} />
        <Stack.Screen name="IPO" component={IpoScreen} />
        <Stack.Screen name="MutualFunds" component={MutualFundsScreen} />
        <Stack.Screen name="SipCalculator" component={SipCalculatorScreen} />
        <Stack.Screen name="MarketIndices" component={MarketIndicesScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
