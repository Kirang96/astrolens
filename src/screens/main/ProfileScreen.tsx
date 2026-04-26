import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Purchases from 'react-native-purchases';
import { CosmicBackground } from '../../components/CosmicBackground';
import { GlassCard } from '../../components/GlassCard';
import { useAppStore } from '../../store/useAppStore';
import { db, fbAuth, firebaseEnabled } from '../../utils/firebase';

function SettingsItem({ icon, title, onPress, value }: { icon: any, title: string, onPress: () => void, value?: string }) {
  return (
    <TouchableOpacity 
      className="flex-row items-center justify-between py-4 border-b border-white/10"
      onPress={onPress}
    >
      <View className="flex-row items-center">
        <View className="w-8 justify-center">
          <Ionicons name={icon} size={22} color="#F0E6FF" />
        </View>
        <Text className="text-white text-base ml-2">{title}</Text>
      </View>
      <View className="flex-row items-center">
        {value && <Text className="text-white/50 text-sm mr-2">{value}</Text>}
        <Ionicons name="chevron-forward" size={16} color="rgba(255,255,255,0.3)" />
      </View>
    </TouchableOpacity>
  );
}

export function ProfileScreen() {
  const profile = useAppStore(state => state.profile);
  const isPremium = useAppStore(state => state.isPremium);
  const uid = useAppStore(state => state.uid);
  const setIsPremium = useAppStore(state => state.setIsPremium);
  const logout = useAppStore(state => state.logout);

  const handleRestore = async () => {
    try {
      const result: any = await Purchases.restorePurchases();
      const customerInfo = result?.customerInfo ?? result?.purchaserInfo ?? result;
      const active = customerInfo?.entitlements?.active ?? {};
      const hasPro = typeof active['pro_access'] !== 'undefined' || Object.keys(active).length > 0;
      setIsPremium(hasPro);
      if (firebaseEnabled && db && uid) {
        await db.collection('users').doc(uid).set({ isPremium: hasPro }, { merge: true });
      }
      Alert.alert("Purchases Restored", hasPro ? "Your subscription is active." : "No active subscription found.");
    } catch (e: any) {
      Alert.alert("Error Restoring Purchases", e.message);
    }
  };

  const handleLogout = async () => {
    try {
      if (firebaseEnabled && fbAuth) {
        await fbAuth.signOut();
      }
    } catch (e) {
      console.error(e);
    }
    logout();
  };

  return (
    <CosmicBackground>
      <SafeAreaView className="flex-1">
        <ScrollView className="flex-1 px-6 pt-6 content-container-pb-24">
          <Text className="text-text text-3xl font-serif mb-6 mt-4">Profile & Settings</Text>

          <GlassCard className="mb-8 border-t-2 border-t-accent bg-card/80">
            <View className="items-center py-4">
              <View className="w-20 h-20 bg-primary/20 rounded-full border border-primary justify-center items-center mb-4">
                <Text className="text-4xl text-accent">♈</Text>
              </View>
              <Text className="text-white text-2xl font-serif mb-1">{profile?.name || 'User'}</Text>
              <Text className="text-white/60 mb-2 uppercase tracking-widest text-xs">
                SUN IN {profile?.zodiacSign || 'ARIES'}
              </Text>
              
              {isPremium ? (
                <View className="bg-accent/20 px-4 py-1 rounded-full border border-accent/50 mt-2">
                  <Text className="text-accent font-bold text-xs uppercase tracking-widest">PRO MEMBER</Text>
                </View>
              ) : (
                <View className="bg-white/10 px-4 py-1 rounded-full border border-white/20 mt-2">
                  <Text className="text-white/60 font-bold text-xs uppercase tracking-widest">FREE TIER</Text>
                </View>
              )}
            </View>
          </GlassCard>

          <Text className="text-primary text-sm font-bold tracking-widest mb-2 px-2">ACCOUNT</Text>
          <GlassCard className="mb-6 px-4 py-0">
            <SettingsItem 
              icon="calendar" 
              title="Edit Birth Details" 
              value={profile?.dob ? new Date(profile.dob).toLocaleDateString() : 'N/A'}
              onPress={() => console.log('Edit details')} 
            />
            {isPremium ? (
              <SettingsItem icon="star" title="Manage Subscription" onPress={() => console.log('Manage sub')} />
            ) : (
              <SettingsItem icon="star-outline" title="Upgrade to Pro" onPress={() => (navigation as any).navigate('Paywall')} />
            )}
            <SettingsItem icon="refresh" title="Restore Purchases" onPress={handleRestore} />
          </GlassCard>

          <Text className="text-primary text-sm font-bold tracking-widest mb-2 px-2">SUPPORT</Text>
          <GlassCard className="mb-6 px-4 py-0">
            <SettingsItem icon="help-circle" title="FAQ & Support" onPress={() => {}} />
            <SettingsItem icon="document-text" title="Terms of Service" onPress={() => {}} />
            <SettingsItem icon="shield-checkmark" title="Privacy Policy" onPress={() => {}} />
          </GlassCard>

          <TouchableOpacity 
            className="flex-row items-center justify-center py-4 rounded-xl border border-red-500/30 bg-red-500/10 mb-20"
            onPress={handleLogout}
          >
            <Ionicons name="log-out-outline" size={20} color="#FF6B6B" />
            <Text className="text-[#FF6B6B] ml-2 font-medium">Clear Data & App Logout</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </CosmicBackground>
  );
}
