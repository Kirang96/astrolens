import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { AuthFlowProvider } from '../context/AuthFlowContext';
import { SignUpWelcomeScreen } from '../screens/auth/SignUpWelcomeScreen';
import { SignUpScreen } from '../screens/auth/SignUpScreen';
import { LoginScreen } from '../screens/auth/LoginScreen';
import { ProfileSetupScreen } from '../screens/auth/ProfileSetupScreen';
import { PaywallScreen } from '../screens/onboarding/PaywallScreen';
import { EmailSignUpScreen } from '../screens/auth/EmailSignUpScreen';
import { EmailLinkPendingScreen } from '../screens/auth/EmailLinkPendingScreen';
import { useAppStore } from '../store/useAppStore';

const Stack = createStackNavigator();

export function AuthStack() {
  const uid = useAppStore((s) => s.uid);
  const isProfileComplete = useAppStore((s) => s.isProfileComplete);

  // If user is signed in but profile is not complete, show ProfileSetup as initial
  const initialRoute = (uid && !isProfileComplete) ? 'ProfileSetup' : 'SignUpWelcome';

  return (
    <AuthFlowProvider>
      <Stack.Navigator 
        initialRouteName={initialRoute}
        screenOptions={{ headerShown: false, cardStyle: { backgroundColor: '#0A0A1A' } }}
      >
        <Stack.Screen name="SignUpWelcome" component={SignUpWelcomeScreen} />
        <Stack.Screen name="SignUp" component={SignUpScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="ProfileSetup" component={ProfileSetupScreen} />
        <Stack.Screen name="Paywall" component={PaywallScreen} />
        <Stack.Screen name="EmailSignUp" component={EmailSignUpScreen} />
        <Stack.Screen name="EmailLinkPending" component={EmailLinkPendingScreen} />
      </Stack.Navigator>
    </AuthFlowProvider>
  );
}
