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
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CosmicBackground } from '../../components/CosmicBackground';
import { GlassCard } from '../../components/GlassCard';
import { fbAuth, firebaseEnabled } from '../../utils/firebase';
import { EMAIL_FOR_SIGNIN_KEY, tryCompleteEmailSignInFromUrl } from '../../utils/emailAuthLink';

export function EmailLinkPendingScreen() {
  const [pasted, setPasted] = useState('');
  const [loading, setLoading] = useState(false);

  const completeWithPastedUrl = async () => {
    if (!firebaseEnabled || !fbAuth) {
      Alert.alert('Unavailable', 'Firebase Auth is not configured.');
      return;
    }
    const url = pasted.trim();
    if (!url) {
      Alert.alert('Paste link', 'Paste the full URL from your sign-in email.');
      return;
    }
    setLoading(true);
    try {
      const ok = await tryCompleteEmailSignInFromUrl(fbAuth, url);
      if (!ok) {
        Alert.alert(
          'Could not complete sign-in',
          'Make sure you use the same email and a fresh link from the latest message.'
        );
      }
    } catch (e: any) {
      console.error(e);
      Alert.alert('Error', e?.message ?? 'Please try again.');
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
        <SafeAreaView className="flex-1 px-6 pt-4 justify-center">
          <Text className="text-text text-3xl font-serif mb-2 text-center">Check your email</Text>
          <Text className="text-white/55 text-sm mb-8 text-center px-2">
            Open the sign-in link on this phone. If the app doesn’t open automatically, copy the link
            from the email and paste it below.
          </Text>

          <GlassCard>
            <Text className="text-white/70 text-xs font-bold tracking-widest mb-2">
              PASTE SIGN-IN LINK (OPTIONAL)
            </Text>
            <TextInput
              className="w-full bg-white/10 text-white rounded-xl px-4 py-3 text-sm border border-white/15 mb-4 min-h-[88px]"
              placeholder="https://..."
              placeholderTextColor="rgba(240, 230, 255, 0.45)"
              autoCapitalize="none"
              multiline
              value={pasted}
              onChangeText={setPasted}
            />

            <TouchableOpacity
              className="bg-accent py-4 rounded-2xl items-center mb-3"
              onPress={completeWithPastedUrl}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#000" />
              ) : (
                <Text className="text-black text-base font-bold tracking-widest">Complete sign-in</Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              className="py-3 items-center"
              onPress={async () => {
                await AsyncStorage.removeItem(EMAIL_FOR_SIGNIN_KEY);
              }}
            >
              <Text className="text-white/40 text-xs">Clear stored email (start over)</Text>
            </TouchableOpacity>
          </GlassCard>
        </SafeAreaView>
      </KeyboardAvoidingView>
    </CosmicBackground>
  );
}
