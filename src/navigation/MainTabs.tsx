import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { DailyScreen } from '../screens/main/DailyScreen';
import { BlueprintScreen } from '../screens/main/BlueprintScreen';
import { PalmScanScreen } from '../screens/main/PalmScanScreen';
import { ProfileScreen } from '../screens/main/ProfileScreen';

const Tab = createBottomTabNavigator();

export function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: 'rgba(10, 10, 26, 0.9)',
          borderTopWidth: 0,
          position: 'absolute',
          elevation: 0,
        },
        tabBarActiveTintColor: '#FFD700',
        tabBarInactiveTintColor: '#F0E6FF',
        tabBarIcon: ({ focused, color, size }) => {
          let iconName = 'star' as keyof typeof Ionicons.glyphMap;

          if (route.name === 'Daily') iconName = (focused ? 'sun' : 'sun-outline') as keyof typeof Ionicons.glyphMap;
          else if (route.name === 'Blueprint')
            iconName = (focused ? 'book' : 'book-outline') as keyof typeof Ionicons.glyphMap;
          else if (route.name === 'Palm Scan')
            iconName = (focused ? 'hand-right' : 'hand-right-outline') as keyof typeof Ionicons.glyphMap;
          else if (route.name === 'Profile')
            iconName = (focused ? 'person' : 'person-outline') as keyof typeof Ionicons.glyphMap;

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Daily" component={DailyScreen} />
      <Tab.Screen name="Blueprint" component={BlueprintScreen} />
      <Tab.Screen name="Palm Scan" component={PalmScanScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
