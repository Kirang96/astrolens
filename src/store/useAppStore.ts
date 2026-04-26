import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export interface UserProfile {
  name: string;
  dob: string;
  timeOfBirth: string;
  birthCity: string;
  latitude: number | null;
  longitude: number | null;
  zodiacSign: string;
  isPremium: boolean;
  gender?: string;
  isProfileComplete?: boolean;
  fcmToken?: string;
  createdAt?: any;
}

export interface BirthReport {
  personality_summary: string;
  love_report: string;
  career_wealth_report: string;
  karmic_lessons: string;
}

interface AppState {
  uid: string | null;
  profile: UserProfile | null;
  isPremium: boolean;
  isProfileComplete: boolean;
  birthReport: BirthReport | null;
  /** True after Firebase auth (or offline guest) has emitted its first state. */
  authReady: boolean;
  setUid: (uid: string | null) => void;
  setProfile: (profile: UserProfile | null) => void;
  setIsPremium: (isPremium: boolean) => void;
  setIsProfileComplete: (isComplete: boolean) => void;
  setBirthReport: (report: BirthReport | null) => void;
  setAuthReady: (ready: boolean) => void;
  logout: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      uid: null,
      profile: null,
      isPremium: false,
      isProfileComplete: false,
      birthReport: null,
      authReady: false,
      setUid: (uid) => set({ uid }),
      setProfile: (profile) => set({ profile }),
      setIsPremium: (isPremium) => set({ isPremium }),
      setIsProfileComplete: (isProfileComplete) => set({ isProfileComplete }),
      setBirthReport: (birthReport) => set({ birthReport }),
      setAuthReady: (authReady) => set({ authReady }),
      logout: () =>
        set({ uid: null, profile: null, isPremium: false, isProfileComplete: false, birthReport: null }),
    }),
    {
      name: 'astrolens-app',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        uid: state.uid,
        profile: state.profile,
        isPremium: state.isPremium,
        isProfileComplete: state.isProfileComplete,
        birthReport: state.birthReport,
      }),
    }
  )
);
