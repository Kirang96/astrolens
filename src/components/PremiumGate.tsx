import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { BlurView } from 'expo-blur';
import { useAppStore } from '../store/useAppStore';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

export function PremiumGate({ children }: { children: React.ReactNode }) {
  const isPremium = useAppStore((state) => state.isPremium);
  const navigation = useNavigation<StackNavigationProp<any>>();

  if (isPremium) {
    return <>{children}</>;
  }

  return (
    <View className="relative overflow-hidden rounded-xl">
      <View className="opacity-40">{children}</View>
      
      <BlurView 
        intensity={20} 
        tint="dark" 
        style={{ position: 'absolute', width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' }}
      >
        <TouchableOpacity 
          className="bg-primary px-6 py-3 rounded-full flex-row items-center border border-accent/50"
          onPress={() => navigation.navigate('Paywall')}
        >
          <Text className="text-white font-bold tracking-wide mr-2">UNLOCK PREMIUM</Text>
          <Text>✨</Text>
        </TouchableOpacity>
      </BlurView>
    </View>
  );
}
