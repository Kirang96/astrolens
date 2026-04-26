import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { CosmicBackground } from '../../components/CosmicBackground';
import { GlassCard } from '../../components/GlassCard';
import { useAppStore } from '../../store/useAppStore';

type HubItem = {
  key: string;
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  route: 'Daily' | 'Blueprint' | 'PalmScan' | 'Profile' | 'Paywall';
};

const ITEMS: HubItem[] = [
  {
    key: 'daily',
    title: 'Daily Forecasts',
    subtitle: 'Today’s reading & cosmic tone',
    icon: 'sunny-outline',
    route: 'Daily',
  },
  {
    key: 'palm',
    title: 'AI Palm Reading',
    subtitle: 'Deep scan of your palm lines',
    icon: 'hand-right-outline',
    route: 'PalmScan',
  },
  {
    key: 'blueprint',
    title: 'Natal Blueprint',
    subtitle: 'Birth chart & life insights',
    icon: 'planet-outline',
    route: 'Blueprint',
  },
  {
    key: 'profile',
    title: 'Profile & Settings',
    subtitle: 'Account, premium, preferences',
    icon: 'person-outline',
    route: 'Profile',
  },
];

export function HomeHubScreen() {
  const navigation = useNavigation<StackNavigationProp<any>>();
  const uid = useAppStore((s) => s.uid);
  const isPremium = useAppStore((s) => s.isPremium);

  return (
    <CosmicBackground>
      <SafeAreaView className="flex-1">
        <ScrollView className="flex-1 px-6 pt-6" contentContainerStyle={{ paddingBottom: 48 }}>
          <View className="flex-row justify-between items-center mb-1">
            <Text className="text-accent text-xs font-bold tracking-widest">ASTROLENS</Text>
            {isPremium && (
              <View className="bg-accent/20 px-2 py-0.5 rounded border border-accent/30">
                <Text className="text-accent text-[10px] font-bold uppercase">PRO</Text>
              </View>
            )}
          </View>
          <Text className="text-text text-4xl font-serif mb-2">Your cosmic hub</Text>
          <Text className="text-white/55 text-sm mb-6">
            Signed in as{' '}
            <Text className="text-white/80">{uid?.startsWith('guest_') ? 'Guest' : 'Member'}</Text>.
          </Text>

          {!isPremium && (
            <TouchableOpacity 
              className="mb-8"
              onPress={() => navigation.navigate('Paywall')}
            >
              <GlassCard className="bg-primary/20 border-primary/50 py-4 flex-row items-center justify-between">
                <View className="flex-1">
                  <Text className="text-white text-lg font-serif">Unlock Pro Features</Text>
                  <Text className="text-white/60 text-xs mt-1">Get unlimited AI scans & deep reports</Text>
                </View>
                <View className="bg-primary px-4 py-2 rounded-full">
                  <Text className="text-white font-bold text-xs">UPGRADE</Text>
                </View>
              </GlassCard>
            </TouchableOpacity>
          )}

          <View className="gap-4">
            {ITEMS.map((item) => (
              <TouchableOpacity key={item.key} activeOpacity={0.85} onPress={() => navigation.navigate(item.route)}>
                <GlassCard className="flex-row items-center py-4 px-4">
                  <View className="w-12 h-12 rounded-2xl bg-primary/25 border border-primary/40 items-center justify-center mr-4">
                    <Ionicons name={item.icon} size={26} color="#FFD700" />
                  </View>
                  <View className="flex-1">
                    <Text className="text-white text-lg font-serif">{item.title}</Text>
                    <Text className="text-white/50 text-sm mt-0.5">{item.subtitle}</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={20} color="rgba(255,255,255,0.35)" />
                </GlassCard>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    </CosmicBackground>
  );
}
