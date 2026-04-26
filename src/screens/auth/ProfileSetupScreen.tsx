import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import DateTimePicker from '@react-native-community/datetimepicker';
import { CosmicBackground } from '../../components/CosmicBackground';
import { GlassCard } from '../../components/GlassCard';
import { useAppStore } from '../../store/useAppStore';
import { db, firebaseEnabled } from '../../utils/firebase';
import { getZodiacSign } from '../../utils/zodiac';
import { getGoogleMapsConfig, isGoogleMapsConfigValid } from '../../utils/secureConfig';

export function ProfileSetupScreen() {
  const profile = useAppStore((state) => state.profile);
  const setProfile = useAppStore((state) => state.setProfile);
  const setIsProfileComplete = useAppStore((state) => state.setIsProfileComplete);
  const uid = useAppStore((state) => state.uid);

  const [name, setName] = useState(profile?.name || '');
  const [gender, setGender] = useState(profile?.gender || '');
  const [date, setDate] = useState(new Date(2000, 0, 1));
  const [time, setTime] = useState(new Date(2000, 0, 1, 12, 0));
  const [city, setCity] = useState(profile?.birthCity || '');
  const [loading, setLoading] = useState(false);

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  const handleSubmit = async () => {
    if (!name.trim() || !gender || !city) {
      Alert.alert('Missing Details', 'Please fill in all fields to align your stars.');
      return;
    }

    if (!uid || !db) {
      Alert.alert('Error', 'Profile data could not be saved. Please restart the app.');
      return;
    }

    setLoading(true);
    try {
      const dob = date.toISOString().split('T')[0];
      const timeOfBirth = `${time.getHours()}:${time.getMinutes().toString().padStart(2, '0')}`;
      const zodiacSign = getZodiacSign(dob);

      const updatedProfile = {
        name: name.trim(),
        gender,
        dob,
        timeOfBirth,
        birthCity: city,
        latitude: null,
        longitude: null,
        zodiacSign,
        isPremium: profile?.isPremium || false,
      };

      await db.collection('users').doc(uid).set(updatedProfile, { merge: true });
      
      setProfile(updatedProfile);
      // Navigate to Paywall instead of finishing immediately
      // Note: navigation is handled by the component that renders this screen
    } catch (error: any) {
      console.error('Failed to save profile:', error);
      Alert.alert('Error', 'Failed to save your profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Get Google Maps API key from secure config
  const googleMapsConfig = getGoogleMapsConfig();
  const googleMapsApiKey = isGoogleMapsConfigValid() ? googleMapsConfig.apiKey : '';

  return (
    <CosmicBackground>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <SafeAreaView className="flex-1 px-6 pt-4">
          <Text className="text-text text-3xl font-serif text-center mb-2 font-medium">
            Welcome to AstroLens
          </Text>
          <Text className="text-white/60 text-center mb-8">
            Complete your cosmic profile to reveal your destiny.
          </Text>

          <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
            <GlassCard className="mb-6">
              <Text className="text-accent text-xs font-bold tracking-widest mb-2">FULL NAME</Text>
              <TextInput
                className="bg-white/5 p-4 rounded-xl text-white text-lg border border-white/10"
                placeholder="How shall the stars call you?"
                placeholderTextColor="rgba(255,255,255,0.3)"
                value={name}
                onChangeText={setName}
              />
            </GlassCard>

            <GlassCard className="mb-6">
              <Text className="text-accent text-xs font-bold tracking-widest mb-2">GENDER</Text>
              <View className="flex-row justify-between">
                {['Male', 'Female', 'Other'].map((g) => (
                  <TouchableOpacity
                    key={g}
                    onPress={() => setGender(g)}
                    className={`px-6 py-3 rounded-xl border ${
                      gender === g ? 'bg-primary border-primary' : 'bg-white/5 border-white/10'
                    }`}
                  >
                    <Text className="text-white font-medium">{g}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </GlassCard>

            <View className="flex-row mb-6 gap-4">
              <GlassCard className="flex-1">
                <Text className="text-accent text-xs font-bold tracking-widest mb-2">BIRTH DATE</Text>
                <TouchableOpacity onPress={() => setShowDatePicker(true)} className="bg-white/5 p-4 rounded-xl border border-white/10">
                  <Text className="text-white">{date.toDateString()}</Text>
                </TouchableOpacity>
              </GlassCard>

              <GlassCard className="flex-1">
                <Text className="text-accent text-xs font-bold tracking-widest mb-2">BIRTH TIME</Text>
                <TouchableOpacity onPress={() => setShowTimePicker(true)} className="bg-white/5 p-4 rounded-xl border border-white/10">
                  <Text className="text-white">
                    {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </Text>
                </TouchableOpacity>
              </GlassCard>
            </View>

            {showDatePicker && (
              <DateTimePicker
                value={date}
                mode="date"
                display="spinner"
                onChange={(e, d) => { setShowDatePicker(false); if(d) setDate(d); }}
              />
            )}
            {showTimePicker && (
              <DateTimePicker
                value={time}
                mode="time"
                display="spinner"
                onChange={(e, d) => { setShowTimePicker(false); if(d) setTime(d); }}
              />
            )}

            <GlassCard className="mb-10 overflow-visible">
              <Text className="text-accent text-xs font-bold tracking-widest mb-2">BIRTH CITY</Text>
              <View style={{ height: 50 }}>
                <GooglePlacesAutocomplete
                  placeholder="Where were you born?"
                  onPress={(data) => setCity(data.description)}
                  query={{
                    key: googleMapsApiKey,
                    language: 'en',
                    types: '(cities)',
                  }}
                  styles={{
                    textInput: {
                      backgroundColor: 'rgba(255,255,255,0.05)',
                      color: 'white',
                      borderRadius: 12,
                      height: 50,
                      borderWidth: 1,
                      borderColor: 'rgba(255,255,255,0.1)',
                    },
                    listView: {
                      backgroundColor: '#1A0B2E',
                      borderRadius: 12,
                      marginTop: 5,
                      borderWidth: 1,
                      borderColor: 'rgba(255,255,255,0.1)',
                    },
                    description: { color: 'white' },
                    row: { backgroundColor: 'transparent', padding: 13, height: 44, flexDirection: 'row' },
                  }}
                />
              </View>
            </GlassCard>

            <TouchableOpacity
              className={`py-4 rounded-full items-center mb-10 ${loading ? 'bg-primary/50' : 'bg-primary'}`}
              onPress={handleSubmit}
              disabled={loading}
            >
              <Text className="text-white text-lg font-bold tracking-widest">
                {loading ? 'ALIGNING STARS...' : 'CONTINUE'}
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </SafeAreaView>
      </KeyboardAvoidingView>
    </CosmicBackground>
  );
}
