import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CosmicBackground } from '../../components/CosmicBackground';
import { GlassCard } from '../../components/GlassCard';
import { fbAuth, firebaseEnabled } from '../../utils/firebase';
import { EMAIL_FOR_SIGNIN_KEY, getEmailActionCodeSettings } from '../../utils/emailAuthLink';

export function EmailSignUpScreen() {
  const navigation = useNavigation<StackNavigationProp<any>>();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const sendLink = async () => {
    if (!firebaseEnabled || !fbAuth) {
      Alert.alert('Unavailable', 'Firebase Auth is not configured.');
      return;
    }
    const trimmed = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      Alert.alert('Invalid email', 'Enter a valid email address.');
      return;
    }
    const settings = getEmailActionCodeSettings();
    if (!settings) {
      Alert.alert(
        'Configuration',
        'Missing EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN (or extra.firebaseAuthDomain). Add it to .env and rebuild.'
      );
      return;
    }
    setLoading(true);
    try {
      await AsyncStorage.setItem(EMAIL_FOR_SIGNIN_KEY, trimmed);
      await fbAuth.sendSignInLinkToEmail(trimmed, settings);
      navigation.navigate('EmailLinkPending');
    } catch (e: any) {
      console.error(e);
      await AsyncStorage.removeItem(EMAIL_FOR_SIGNIN_KEY);
      Alert.alert('Could not send email', e?.message ?? 'Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <CosmicBackground>
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <SafeAreaView className="flex-1 px-6 pt-4">
          <TouchableOpacity onPress={() => navigation.goBack()} className="mb-6 self-start">
            <Text className="text-white/50 text-base">← Back</Text>
          </TouchableOpacity>

          <Text className="text-text text-3xl font-serif mb-2">Email sign-in</Text>
          <Text className="text-white/55 text-sm mb-8">
            We’ll send a secure sign-in link to your inbox. Open it on this device to finish (or paste
            the link on the next screen).
          </Text>

          <GlassCard>
            <Text className="text-white/70 text-xs font-bold tracking-widest mb-2">EMAIL</Text>
            <TextInput
              className="w-full bg-white/10 text-white rounded-xl px-4 py-3 text-lg border border-white/15 mb-6"
              placeholder="you@example.com"
              placeholderTextColor="rgba(240, 230, 255, 0.45)"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              value={email}
              onChangeText={setEmail}
            />

            <TouchableOpacity
              className="bg-accent py-4 rounded-2xl items-center"
              onPress={sendLink}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#000" />
              ) : (
                <Text className="text-black text-base font-bold tracking-widest">Send sign-in link</Text>
              )}
            </TouchableOpacity>
          </GlassCard>
        </SafeAreaView>
      </KeyboardAvoidingView>
    </CosmicBackground>
  );
}
