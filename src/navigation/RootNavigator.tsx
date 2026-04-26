import React from 'react';
import { View, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { AuthStack } from './AuthStack';
import { HomeStack } from './HomeStack';
import { useAppStore } from '../store/useAppStore';

const Stack = createStackNavigator();

export function RootNavigator() {
  const uid = useAppStore((state) => state.uid);
  const authReady = useAppStore((state) => state.authReady);

  if (!authReady) {
    return (
      <View style={{ flex: 1, backgroundColor: '#0A0A1A', justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#FFD700" />
      </View>
    );
  }

  const signedIn = !!uid;
  const isProfileComplete = useAppStore((state) => state.isProfileComplete);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {signedIn && isProfileComplete ? (
          <Stack.Screen name="Home" component={HomeStack} />
        ) : (
          <Stack.Screen name="Auth" component={AuthStack} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
