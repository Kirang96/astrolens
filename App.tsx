import 'react-native-gesture-handler';
import "./global.css";
import React, { useEffect, useState } from 'react';
import { StatusBar, Platform, Alert, ActivityIndicator } from 'react-native';
import * as Linking from 'expo-linking';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Purchases from 'react-native-purchases';
import * as Notifications from 'expo-notifications';
import { RootNavigator } from './src/navigation/RootNavigator';
import { useAppStore } from './src/store/useAppStore';
import { db, fbAuth, firebaseEnabled, initializeFirebase } from './src/utils/firebase';
import { tryCompleteEmailSignInFromUrl } from './src/utils/emailAuthLink';
import type { FirebaseAuthTypes } from '@react-native-firebase/auth';
import { getRevenueCatConfig, isRevenueCatConfigValid } from './src/utils/secureConfig';

// Set up local notifications
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function App() {
  const setUid = useAppStore((s) => s.setUid);
  const setProfile = useAppStore((s) => s.setProfile);
  const setIsPremium = useAppStore((s) => s.setIsPremium);
  const setIsProfileComplete = useAppStore((s) => s.setIsProfileComplete);
  const setBirthReport = useAppStore((s) => s.setBirthReport);
  const setAuthReady = useAppStore((s) => s.setAuthReady);
  const [storeHydrated, setStoreHydrated] = useState(() => useAppStore.persist.hasHydrated());
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    const persist = useAppStore.persist;
    if (persist.hasHydrated()) {
      setStoreHydrated(true);
      return;
    }
    const unsub = persist.onFinishHydration(() => {
      setStoreHydrated(true);
      setInitializing(false);
    });
    return unsub;
  }, []);

  useEffect(() => {
    // 1. Setup RevenueCat
    try {
      const rcConfig = getRevenueCatConfig();
      
      if (isRevenueCatConfigValid()) {
        Purchases.configure({ 
          apiKey: Platform.select({
            ios: rcConfig.appleKey,
            android: rcConfig.googleKey,
          }) || ''
        });
      }
    } catch (error) {
      console.warn('RevenueCat configuration failed:', error);
      // Continue without RevenueCat instead of crashing
    }

    // 2. Schedule Daily Local Notification (8:00 AM)
    async function schedulePush() {
      try {
        const { status } = await Notifications.requestPermissionsAsync();
        if (status === 'granted') {
          await Notifications.cancelAllScheduledNotificationsAsync();
          await Notifications.scheduleNotificationAsync({
            content: {
              title: "Your Stellar Reading is Ready ✨",
              body: "The stars have aligned for today. Tap to reveal your cosmic insights.",
              data: { screen: 'Daily' },
            },
            trigger: { 
              type: Notifications.SchedulableTriggerInputTypes.CALENDAR,
              hour: 8, 
              minute: 0, 
              repeats: true 
            },
          });
        }
      } catch (error) {
        console.error('Notification setup failed:', error);
        // Don't alert user about notification failure - it's not critical
      }
    }
    
    schedulePush();
    
    // Initialize Firebase with error handling
    initializeFirebase().catch(error => {
      console.error('Firebase initialization failed:', error);
      // Don't show alert here - let auth flow handle it gracefully
    });
  }, []);

  useEffect(() => {
    if (!storeHydrated || initializing) return;

    if (!firebaseEnabled || !fbAuth) {
      setAuthReady(true);
      return;
    }

    const dbRef = db;
    if (!fbAuth || !dbRef) {
      setAuthReady(true);
      return;
    }
    
    const unsub = fbAuth.onAuthStateChanged(async (user: FirebaseAuthTypes.User | null) => {
      setAuthReady(true);
      try {
        if (!user) {
          const isGuest = useAppStore.getState().uid?.startsWith('guest_');
          if (isGuest) return;
          setUid(null);
          setProfile(null);
          setIsPremium(false);
          setIsProfileComplete(false);
          setBirthReport(null);
          return;
        }

        setUid(user.uid);
        if (!dbRef) return;

        const userSnap = await dbRef.collection('users').doc(user.uid).get();
        if (userSnap.exists()) {
          const data = userSnap.data();
          if (data) {
            setProfile({
              name: data.name ?? '',
              dob: data.dob ?? '',
              timeOfBirth: data.timeOfBirth ?? '',
              birthCity: data.birthCity ?? '',
              latitude: data.latitude ?? null,
              longitude: data.longitude ?? null,
              zodiacSign: data.zodiacSign ?? '',
              isPremium: !!data.isPremium,
              gender: data.gender ?? '',
              fcmToken: data.fcmToken,
              createdAt: data.createdAt,
            });
            setIsPremium(!!data.isPremium);
            const isComplete = !!(data.name && data.dob && data.timeOfBirth && data.birthCity && data.gender);
            setIsProfileComplete(isComplete);
          }
        } else {
          setIsProfileComplete(false);
        }

        const reportSnap = await dbRef.collection('birth_reports').doc(user.uid).get();
        if (reportSnap.exists()) {
          setBirthReport(reportSnap.data() as any);
        }
      } catch (e) {
        console.error('Failed to hydrate app state', e);
        // Don't show alert here - let user continue and handle gracefully
      }
    });

    return () => {
      try {
        unsub();
      } catch (error) {
        console.error('Error in auth state cleanup:', error);
      }
    };
  }, [storeHydrated, setAuthReady, setBirthReport, setIsPremium, setProfile, setUid, setIsProfileComplete, initializing]);

  useEffect(() => {
    if (!firebaseEnabled || !fbAuth) return;

    async function handleUrl(url: string | null) {
      if (!url) return;
      try {
        await tryCompleteEmailSignInFromUrl(fbAuth, url);
      } catch (e) {
        console.error('Email link handling failed', e);
        // Don't show alert here - let user continue gracefully
      }
    }

    const sub = Linking.addEventListener('url', ({ url }) => {
      handleUrl(url);
    });
    Linking.getInitialURL().then(handleUrl).catch(error => {
      console.error('Initial URL handling failed:', error);
    });
    return () => {
      try {
        sub.remove();
      } catch (error) {
        console.error('Error removing URL listener:', error);
      }
    };
  }, [fbAuth]);

  // Show loading screen while initializing
  if (initializing || !storeHydrated) {
    return (
      <GestureHandlerRootView style={{ flex: 1, backgroundColor: '#0A0A1A', justifyContent: 'center', alignItems: 'center' }}>
        <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
        <ActivityIndicator size="large" color="#FFD700" />
      </GestureHandlerRootView>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <RootNavigator />
    </GestureHandlerRootView>
  );
}
