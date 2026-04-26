import React from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';
import { CosmicBackground } from '../../components/CosmicBackground';
import { GlassCard } from '../../components/GlassCard';
import { firebaseEnabled } from '../../utils/firebase';
import { useAppStore } from '../../store/useAppStore';

export function SignUpWelcomeScreen() {
  const navigation = useNavigation<StackNavigationProp<any>>();
  const setUid = useAppStore((s) => s.setUid);

  const continueAsGuest = () => {
    const id = `guest_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`;
    setUid(id);
  };

  return (
    <CosmicBackground>
      <SafeAreaView className="flex-1 px-6 pt-8">
        <View className="flex-1 justify-center">
          <Text className="text-accent text-center text-sm font-bold tracking-widest mb-2">
            ASTROLENS
          </Text>
          <Text className="text-text text-5xl font-serif text-center mb-3 font-medium">
            AstroLens
          </Text>
          <Text className="text-white/60 text-center text-base mb-12 px-4 leading-relaxed">
            Your personal cosmic guide to palm reading, astrology, and destiny.
          </Text>

          <GlassCard className="mb-6">
            <TouchableOpacity
              className="bg-accent py-4 rounded-2xl items-center mb-4"
              onPress={() => navigation.navigate('SignUp')}
            >
              <Text className="text-black text-lg font-bold tracking-widest">
                SIGN UP
              </Text>
              <Text className="text-black/60 text-xs mt-0.5">New to the stars? Join us.</Text>
            </TouchableOpacity>

            <TouchableOpacity
              className="bg-white/10 py-4 rounded-2xl items-center border border-white/20"
              onPress={() => navigation.navigate('Login')}
            >
              <Text className="text-white text-lg font-bold tracking-widest">
                LOGIN
              </Text>
              <Text className="text-white/50 text-xs mt-0.5">Welcome back, traveler.</Text>
            </TouchableOpacity>
          </GlassCard>

          <TouchableOpacity className="py-4 items-center" onPress={continueAsGuest}>
            <Text className="text-white/45 text-sm font-medium">
              Continue without signing in {!firebaseEnabled ? '(offline / demo)' : ''}
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </CosmicBackground>
  );
}
