import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, ScrollView, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CosmicBackground } from '../../components/CosmicBackground';
import { GlassCard } from '../../components/GlassCard';
import { PremiumGate } from '../../components/PremiumGate';
import { useAppStore } from '../../store/useAppStore';
import { db, firebaseEnabled } from '../../utils/firebase';

export function DailyScreen() {
  const profile = useAppStore(state => state.profile);
  const [refreshing, setRefreshing] = useState(false);

  // Mocked state for daily insight pulled from Firestore
  const [insight, setInsight] = useState({
    daily_hook: "The moon trines Venus today, creating an aura of harmony around your relationships. Lean into your intuition.",
    deep_reading: "Today's cosmic alignment favors taking slow, methodical steps rather than rushing into impulsive decisions. Your planetary ruler is gaining strength in the 4th house, highlighting home and inner security. Listen to your body and avoid overcommitting your energy. In the evening, an unexpected conversation could bring startling clarity regarding a career move you've been pondering.",
    lucky_color: "#7B2FBE",
    lucky_time: "3:00 PM - 5:00 PM"
  });

  const docId = useMemo(() => {
    const sign = profile?.zodiacSign;
    if (!sign) return null;
    const dateStr = new Date().toISOString().split('T')[0];
    return `${dateStr}-${sign}`;
  }, [profile?.zodiacSign]);

  const loadInsight = async () => {
    if (!firebaseEnabled || !db || !docId) return;
    const snap = await db.collection('daily_insights').doc(docId).get();
    if (snap.exists()) {
      setInsight(snap.data() as any);
    }
  };

  useEffect(() => {
    loadInsight().catch((e) => console.error('Failed to load daily insight', e));
  }, [docId]);

  const onRefresh = () => {
    setRefreshing(true);
    loadInsight()
      .catch((e) => console.error('Failed to refresh daily insight', e))
      .finally(() => setRefreshing(false));
  };

  return (
    <CosmicBackground>
      <SafeAreaView className="flex-1">
        <ScrollView 
          className="flex-1 px-6 pt-6"
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#fff" />}
        >
          <View className="flex-row justify-between items-center mb-8">
            <View>
              <Text className="text-white/60 text-lg">Good Morning,</Text>
              <Text className="text-text text-3xl font-serif">{profile?.name || 'Stargazer'}</Text>
            </View>
            <View className="w-12 h-12 rounded-full bg-white/10 items-center justify-center">
              <Text className="text-2xl">♈</Text>
            </View>
          </View>

          <View className="flex-row space-x-4 mb-6">
            <GlassCard className="flex-1 py-4 items-center">
              <Text className="text-white/60 text-xs tracking-widest mb-2 font-medium">LUCKY COLOR</Text>
              <View className="w-8 h-8 rounded-full mb-1" style={{ backgroundColor: insight.lucky_color }} />
              <Text className="text-white text-sm capitalize">Purple</Text>
            </GlassCard>
            <GlassCard className="flex-1 py-4 items-center">
              <Text className="text-white/60 text-xs tracking-widest mb-2 font-medium">LUCKY TIME</Text>
              <Text className="text-2xl mb-1">⏳</Text>
              <Text className="text-white text-sm">{insight.lucky_time}</Text>
            </GlassCard>
          </View>

          <GlassCard className="mb-6 border-l-4 border-l-primary">
            <Text className="text-white text-lg font-serif leading-relaxed italic">
              "{insight.daily_hook}"
            </Text>
          </GlassCard>

          <Text className="text-accent text-sm font-bold tracking-widest mb-4 mt-6">DEEP READING</Text>
          <PremiumGate>
            <GlassCard className="mb-24">
              <Text className="text-white/90 text-base leading-7">
                {insight.deep_reading}
              </Text>
            </GlassCard>
          </PremiumGate>
        </ScrollView>
      </SafeAreaView>
    </CosmicBackground>
  );
}
