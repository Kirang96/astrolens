import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';
import { getFirebaseConfig, isFirebaseConfigValid } from './secureConfig';

export const EMAIL_FOR_SIGNIN_KEY = 'EMAIL_FOR_SIGNIN';

/** Firebase email-link sign-in settings (HTTPS continue URL required by Firebase). */
export function getEmailActionCodeSettings(): {
  handleCodeInApp: boolean;
  url: string;
  iOS: { bundleId: string };
  android: { packageName: string; installApp: boolean; minimumVersion: string };
} | null {
  // Check if we have valid Firebase configuration
  if (!isFirebaseConfigValid()) {
    console.warn('Firebase configuration is not properly set up');
    return null;
  }

  const firebaseConfig = getFirebaseConfig();
  const authDomain = firebaseConfig.authDomain;

  if (!authDomain) return null;

  return {
    handleCodeInApp: true,
    url: `https://${authDomain}/__/auth/handler`,
    iOS: { bundleId: 'com.astrolens.app' },
    android: {
      packageName: 'com.astrolens.app',
      installApp: true,
      minimumVersion: '1',
    },
  };
}

/** Complete email link sign-in when the app receives the Firebase link (or user pastes it). */
export async function tryCompleteEmailSignInFromUrl(
  fbAuth: { isSignInWithEmailLink: (l: string) => Promise<boolean>; signInWithEmailLink: (e: string, l: string) => Promise<unknown> },
  url: string | null
): Promise<boolean> {
  if (!url || !fbAuth) {
    console.warn('Invalid parameters for email sign-in');
    return false;
  }
  
  try {
    const email = await AsyncStorage.getItem(EMAIL_FOR_SIGNIN_KEY);
    if (!email) {
      console.warn('No email found for sign-in');
      return false;
    }
    
    const ok = await fbAuth.isSignInWithEmailLink(url);
    if (!ok) {
      console.warn('Invalid sign-in link');
      return false;
    }
    
    await fbAuth.signInWithEmailLink(email, url);
    await AsyncStorage.removeItem(EMAIL_FOR_SIGNIN_KEY);
    return true;
  } catch (error) {
    console.error('Email link sign-in failed:', error);
    throw error; // Re-throw to let caller handle it appropriately
  }
}
