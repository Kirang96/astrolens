import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, ActivityIndicator, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { FontAwesome } from '@expo/vector-icons';
import { CosmicBackground } from '../../components/CosmicBackground';
import { GlassCard } from '../../components/GlassCard';
import { fbAuth, firebaseEnabled } from '../../utils/firebase';
import { EMAIL_FOR_SIGNIN_KEY, getEmailActionCodeSettings } from '../../utils/emailAuthLink';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { GoogleSignin } from '@react-native-google-signin/google-signin';

export function SignUpScreen() {
  const navigation = useNavigation<StackNavigationProp<any>>();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const onEmailSignUp = async () => {
    if (!email.trim() || !email.includes('@')) {
      Alert.alert('Invalid Email', 'Please enter a valid email address.');
      return;
    }

    setLoading(true);
    try {
      const settings = getEmailActionCodeSettings();
      if (!settings || !fbAuth) {
        throw new Error('Authentication not properly configured');
      }

      await fbAuth.sendSignInLinkToEmail(email, settings);
      await AsyncStorage.setItem(EMAIL_FOR_SIGNIN_KEY, email);
      navigation.navigate('EmailLinkPending', { email });
    } catch (error: any) {
      console.error('Email sign-up failed:', error);
      Alert.alert('Error', error.message || 'Could not send sign-up link. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const onGoogleSignUp = async () => {
    setGoogleLoading(true);
    try {
      // GoogleSignin.configure is handled in App.tsx for security
      const { data } = await GoogleSignin.signIn();
      const idToken = data?.idToken;
      if (!idToken) throw new Error('No ID token found');
      
      // Use the properly configured fbAuth from firebase.ts
      const authModule = require('@react-native-firebase/auth');
      const googleCredential = authModule.GoogleAuthProvider.credential(idToken);
      await fbAuth.signInWithCredential(googleCredential);
      
      // Navigation happens automatically via onAuthStateChanged in App.tsx
    } catch (error: any) {
      console.error('Google sign-in failed:', error);
      if (error.code !== 'ASYNC_OP_IN_PROGRESS') {
        Alert.alert('Google Sign-In Error', error.message || 'Could not sign in with Google. Please try again.');
      }
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <CosmicBackground>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} className="flex-1">
        <SafeAreaView className="flex-1 px-6 pt-4">
          <TouchableOpacity onPress={() => navigation.goBack()} className="mb-6 self-start">
            <Text className="text-white/50 text-base">← Back</Text>
          </TouchableOpacity>

          <Text className="text-text text-4xl font-serif mb-2">Create Account</Text>
          <Text className="text-white/55 text-sm mb-10">
            Join AstroLens to explore your destiny and keep your cosmic insights synced.
          </Text>

          <GlassCard className="mb-8">
            <TouchableOpacity
              className="flex-row bg-white py-4 rounded-2xl items-center justify-center mb-6"
              onPress={onGoogleSignUp}
              disabled={googleLoading}
            >
              {googleLoading ? (
                <ActivityIndicator color="#000" />
              ) : (
                <>
                  <FontAwesome name="google" size={20} color="#DB4437" className="mr-3" />
                  <Text className="text-black text-base font-bold ml-2">Continue with Google</Text>
                </>
              )}
            </TouchableOpacity>

            <View className="flex-row items-center mb-6">
              <View className="flex-1 h-[1px] bg-white/10" />
              <Text className="mx-4 text-white/30 text-xs font-bold">OR EMAIL</Text>
              <View className="flex-1 h-[1px] bg-white/10" />
            </View>

            <Text className="text-white/70 text-xs font-bold tracking-widest mb-2">EMAIL ADDRESS</Text>
            <TextInput
              className="w-full bg-white/10 text-white rounded-xl px-4 py-3 text-lg border border-white/15 mb-6"
              placeholder="explorer@cosmos.com"
              placeholderTextColor="rgba(240, 230, 255, 0.45)"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />

            <TouchableOpacity
              className="bg-primary py-4 rounded-2xl items-center"
              onPress={onEmailSignUp}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text className="text-white text-base font-bold tracking-widest">SEND MAGIC LINK</Text>
              )}
            </TouchableOpacity>
          </GlassCard>

          <View className="flex-row justify-center mt-auto mb-6">
            <Text className="text-white/50">Already have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text className="text-accent font-bold">Log In</Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </KeyboardAvoidingView>
    </CosmicBackground>
  );
}
