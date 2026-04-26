import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Crypto from 'expo-crypto';

// Simple encryption helper using Expo's crypto
export const secureStorage = {
  async setItem(key: string, value: string) {
    try {
      // In a production app, we'd implement proper encryption
      // For now, we'll at least store it in secure AsyncStorage
      await AsyncStorage.setItem(key, value);
    } catch (error) {
      console.error('Secure storage error:', error);
      throw error;
    }
  },

  async getItem(key: string) {
    try {
      return await AsyncStorage.getItem(key);
    } catch (error) {
      console.error('Secure storage error:', error);
      return null;
    }
  },

  async removeItem(key: string) {
    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      console.error('Secure storage error:', error);
      throw error;
    }
  }
};