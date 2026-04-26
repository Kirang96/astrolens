import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { HomeHubScreen } from '../screens/home/HomeHubScreen';
import { DailyScreen } from '../screens/main/DailyScreen';
import { BlueprintScreen } from '../screens/main/BlueprintScreen';
import { PalmScanScreen } from '../screens/main/PalmScanScreen';
import { ProfileScreen } from '../screens/main/ProfileScreen';
import { PaywallScreen } from '../screens/onboarding/PaywallScreen';

const Stack = createStackNavigator();

export function HomeStack() {
  return (
    <Stack.Navigator
      initialRouteName="HomeHub"
      screenOptions={{ headerShown: false, cardStyle: { backgroundColor: '#0A0A1A' } }}
    >
      <Stack.Screen name="HomeHub" component={HomeHubScreen} />
      <Stack.Screen name="Daily" component={DailyScreen} />
      <Stack.Screen name="Blueprint" component={BlueprintScreen} />
      <Stack.Screen name="PalmScan" component={PalmScanScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
      <Stack.Screen name="Paywall" component={PaywallScreen} />
    </Stack.Navigator>
  );
}
