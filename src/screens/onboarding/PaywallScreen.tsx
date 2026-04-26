import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation, CommonActions } from '@react-navigation/native';

function getOutermostNavigation(navigation: { getParent: () => any }) {
  let nav: any = navigation;
  let parent = navigation.getParent();
  while (parent) {
    nav = parent;
    parent = parent.getParent();
  }
  return nav;
}
import { CosmicBackground } from '../../components/CosmicBackground';
import { GlassCard } from '../../components/GlassCard';
import Purchases from 'react-native-purchases';
import { db, firebaseEnabled } from '../../utils/firebase';

export function PaywallScreen() {
  const navigation = useNavigation<StackNavigationProp<any>>();
  const setIsPremium = useAppStore(state => state.setIsPremium);
  const setIsProfileComplete = useAppStore(state => state.setIsProfileComplete);
  const isProfileComplete = useAppStore(state => state.isProfileComplete);
  const uid = useAppStore(state => state.uid);
  const [isLoading, setIsLoading] = useState(false);
  const [packageToBuy, setPackageToBuy] = useState<any>(null);
  
  const proceedToMain = () => {
    // If we're in onboarding, mark it complete
    if (!isProfileComplete) {
      setIsProfileComplete(true);
      return; 
    }

    // Otherwise (from HomeHub), just go back
    navigation.goBack();
  };

  const grantDevPremium = async () => {
    try {
      setIsLoading(true);
      setIsPremium(true);
      if (firebaseEnabled && db && uid) {
        await db.collection('users').doc(uid).set({ isPremium: true }, { merge: true });
      }
      Alert.alert("Success (DEV)", "Pro access granted via simulated payment.");
      proceedToMain();
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePurchase = async () => {
    try {
      if (!packageToBuy) {
        Alert.alert('Not ready', 'Offerings are still loading. Please try again.');
        return;
      }
      setIsLoading(true);
      const result: any = await Purchases.purchasePackage(packageToBuy);
      const purchaserInfo = result?.customerInfo ?? result?.purchaserInfo;
      const active = purchaserInfo?.entitlements?.active ?? {};
      const hasPro = typeof active['pro_access'] !== 'undefined' || Object.keys(active).length > 0;
      if (hasPro) {
        setIsPremium(true);
        if (firebaseEnabled && db && uid) {
          await db.collection('users').doc(uid).set({ isPremium: true }, { merge: true });
        }
      }
      proceedToMain();
    } catch (e: any) {
      if (!e.userCancelled) {
        console.error(e);
        Alert.alert('Purchase failed', e?.message ?? 'Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let mounted = true;
    async function loadOfferings() {
      try {
        if (uid) {
          await Purchases.logIn(uid);
        }
        const offerings = await Purchases.getOfferings();
        const current = offerings.current;
        const pkg =
          current?.availablePackages?.[0] ??
          current?.lifetime ??
          current?.annual ??
          current?.monthly ??
          null;
        if (mounted) setPackageToBuy(pkg);
      } catch (e) {
        console.error('Failed to load offerings', e);
      }
    }
    loadOfferings();
    return () => {
      mounted = false;
    };
  }, [uid]);

  return (
    <CosmicBackground>
      <SafeAreaView className="flex-1 px-6 pt-4">
        <TouchableOpacity onPress={proceedToMain} className="self-end p-2 mb-4">
          <Text className="text-white/50 text-base font-medium">Maybe Later</Text>
        </TouchableOpacity>

        <View className="flex-1 justify-center">
          <Text className="text-accent text-center text-sm font-bold tracking-widest mb-2">ASTROLENS PRO</Text>
          <Text className="text-text text-4xl font-serif text-center mb-8 font-medium">
            Unlock Your{'\n'}Cosmic Destiny
          </Text>

          <GlassCard className="mb-10 bg-primary/20 border-primary/50">
            <View className="space-y-4">
              <View className="flex-row items-center">
                <Text className="text-2xl mr-4">❤️</Text>
                <Text className="text-white text-lg font-medium">Deep Love Compatibility</Text>
              </View>
              <View className="flex-row items-center">
                <Text className="text-2xl mr-4">💰</Text>
                <Text className="text-white text-lg font-medium">Career & Wealth Insights</Text>
              </View>
              <View className="flex-row items-center">
                <Text className="text-2xl mr-4">👁️</Text>
                <Text className="text-white text-lg font-medium">Full AI Palm Readings</Text>
              </View>
              <View className="flex-row items-center">
                <Text className="text-2xl mr-4">✨</Text>
                <Text className="text-white text-lg font-medium">Unlimited Daily Forecasts</Text>
              </View>
            </View>
          </GlassCard>

          <TouchableOpacity 
            className="w-full bg-accent py-4 rounded-full items-center shadow-lg shadow-accent/30 mb-4"
            onPress={handlePurchase}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color="#000" />
            ) : (
              <Text className="text-black text-lg font-bold tracking-widest">START 3-DAY FREE TRIAL</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity 
            className="w-full border border-white/20 py-4 rounded-full items-center mb-6"
            onPress={grantDevPremium}
            disabled={isLoading}
          >
            <Text className="text-white text-sm font-bold tracking-widest uppercase">GRANT PRO ACCESS (DEV ONLY)</Text>
          </TouchableOpacity>

          <Text className="text-white/50 text-center text-xs">
            Then {packageToBuy?.product?.priceString || '$29.99'} / year. Cancel anytime in App Store settings.
          </Text>
        </View>
      </SafeAreaView>
    </CosmicBackground>
  );
}
