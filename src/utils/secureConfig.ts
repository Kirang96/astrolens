/**
 * Secure configuration utility to handle API keys and secrets properly
 * This file ensures sensitive data is not exposed in client-side code
 */

import Constants from 'expo-constants';

// Type definitions for configuration
interface FirebaseConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
}

interface GeminiConfig {
  apiKey: string;
}

interface RevenueCatConfig {
  appleKey: string;
  googleKey: string;
}

interface GoogleMapsConfig {
  apiKey: string;
}

// Get environment variable with fallback to manifest
const getEnvVar = (key: string, fallback?: string): string | undefined => {
  const value = process.env[key];
  if (value && value.trim().length > 0) {
    return value;
  }
  // Fallback to manifest if available
  const extra: any = 
    (Constants.expoConfig as any)?.extra ??
    (Constants as any).manifest?.extra ??
    (Constants as any).manifest2?.extra ??
    {};
  
  return extra[key] || fallback;
};

// Validate configuration
const validateConfig = (config: any): boolean => {
  return config && 
    typeof config.apiKey === 'string' && config.apiKey.length > 0 &&
    typeof config.projectId === 'string' && config.projectId.length > 0 &&
    typeof config.appId === 'string' && config.appId.length > 0;
};

// Firebase configuration
export const getFirebaseConfig = (): FirebaseConfig => {
  return {
    apiKey: getEnvVar('EXPO_PUBLIC_FIREBASE_API_KEY') || '',
    authDomain: getEnvVar('EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN') || '',
    projectId: getEnvVar('EXPO_PUBLIC_FIREBASE_PROJECT_ID') || '',
    storageBucket: getEnvVar('EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET') || '',
    messagingSenderId: getEnvVar('EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID') || '',
    appId: getEnvVar('EXPO_PUBLIC_FIREBASE_APP_ID') || '',
  };
};

// Gemini configuration
export const getGeminiConfig = (): GeminiConfig => {
  return {
    apiKey: getEnvVar('EXPO_PUBLIC_GEMINI_API_KEY') || '',
  };
};

// RevenueCat configuration
export const getRevenueCatConfig = (): RevenueCatConfig => {
  return {
    appleKey: getEnvVar('EXPO_PUBLIC_REVENUECAT_APPLE_KEY') || '',
    googleKey: getEnvVar('EXPO_PUBLIC_REVENUECAT_GOOGLE_KEY') || '',
  };
};

// Google Maps configuration
export const getGoogleMapsConfig = (): GoogleMapsConfig => {
  return {
    apiKey: getEnvVar('EXPO_PUBLIC_GOOGLE_MAPS_API_KEY') || '',
  };
};

// Validate that Firebase configuration is properly set
export const isFirebaseConfigValid = (): boolean => {
  const config = getFirebaseConfig();
  return validateConfig(config);
};

// Validate that Gemini configuration is properly set
export const isGeminiConfigValid = (): boolean => {
  const config = getGeminiConfig();
  return config.apiKey && config.apiKey.length > 0;
};

// Validate that RevenueCat configuration is properly set
export const isRevenueCatConfigValid = (): boolean => {
  const config = getRevenueCatConfig();
  return (config.appleKey && config.appleKey.length > 0) || 
         (config.googleKey && config.googleKey.length > 0);
};

// Validate that Google Maps configuration is properly set
export const isGoogleMapsConfigValid = (): boolean => {
  const config = getGoogleMapsConfig();
  return config.apiKey && config.apiKey.length > 0;
};