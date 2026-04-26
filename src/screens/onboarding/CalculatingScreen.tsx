import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';
import { db, fbAuth, fbFunctions, firebaseEnabled, firestore } from '../../utils/firebase';
import { CosmicBackground } from '../../components/CosmicBackground';
import { useAppStore } from '../../store/useAppStore';
import { getZodiacSign } from '../../utils/zodiac';

const MESSAGES = [
  "Mapping celestial positions...",
  "Reading cosmic energies...",
  "Consulting the stars...",
  "Synthesizing your destiny..."
];

export function CalculatingScreen() {
  const navigation = useNavigation<StackNavigationProp<any>>();
  const [msgIndex, setMsgIndex] = useState(0);
  const profile = useAppStore(state => state.profile);
  const storeUid = useAppStore(state => state.uid);
  const setUid = useAppStore(state => state.setUid);
  const setProfile = useAppStore(state => state.setProfile);
  const setBirthReport = useAppStore(state => state.setBirthReport);

  useEffect(() => {
    // Cycle messages
    const interval = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    async function calculateChart() {
      try {
        const isGuest = storeUid?.startsWith('guest_') ?? false;

        if (!firebaseEnabled || !fbAuth || !db || !fbFunctions || isGuest) {
          // Backend not configured yet (missing Firebase/Gemini keys) or local guest session.
          await new Promise(r => setTimeout(r, 2500));
          navigation.navigate('PaywallScreen');
          return;
        }

        // 1. Use existing signed-in user when present (phone/email); otherwise anonymous for legacy flow
        let uid = fbAuth.currentUser?.uid ?? null;
        if (!uid) {
          const cred = await fbAuth.signInAnonymously();
          uid = cred.user.uid;
        }
        setUid(uid);

        // 2. Compute Zodiac
        if (profile) {
          const zodiacSign = getZodiacSign(profile.dob);
          const updatedProfile = { ...profile, zodiacSign };
          setProfile(updatedProfile);

          // 3. Save user profile (used by Cloud Functions)
          await db.collection('users').doc(uid).set(
            {
              ...updatedProfile,
              uid,
              isPremium: false,
              createdAt: firestore.FieldValue.serverTimestamp(),
            },
            { merge: true }
          );

          // 4. Generate birth chart (writes to birth_reports/{uid})
          const generateChart = fbFunctions.httpsCallable('generateBirthChart');
          await generateChart();

          // 5. Load the report into state
          const reportSnap = await db.collection('birth_reports').doc(uid).get();
          if (reportSnap.exists()) {
            setBirthReport(reportSnap.data() as any);
          }
        }

        navigation.navigate('PaywallScreen');
      } catch (error) {
        console.error("Calculation Error:", error);
        // Navigate anyway for demo
        navigation.navigate('PaywallScreen');
      }
    }

    calculateChart();
  }, []);

  return (
    <CosmicBackground>
      <SafeAreaView className="flex-1 justify-center items-center px-6">
        <View className="mb-10 w-48 h-48 justify-center items-center rounded-full border border-primary/30">
          <Text className="text-6xl">✨</Text>
          {/* Implement LottieView here */}
        </View>
        <Text className="text-text text-xl font-serif tracking-wide opacity-80 animate-pulse">
          {MESSAGES[msgIndex]}
        </Text>
      </SafeAreaView>
    </CosmicBackground>
  );
}
