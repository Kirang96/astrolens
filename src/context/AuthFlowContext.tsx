import React, { createContext, useContext, useState } from 'react';
import type { FirebaseAuthTypes } from '@react-native-firebase/auth';

type AuthFlowContextValue = {
  phoneConfirmation: FirebaseAuthTypes.ConfirmationResult | null;
  setPhoneConfirmation: (c: FirebaseAuthTypes.ConfirmationResult | null) => void;
};

const AuthFlowContext = createContext<AuthFlowContextValue | null>(null);

export function AuthFlowProvider({ children }: { children: React.ReactNode }) {
  const [phoneConfirmation, setPhoneConfirmation] =
    useState<FirebaseAuthTypes.ConfirmationResult | null>(null);

  return (
    <AuthFlowContext.Provider value={{ phoneConfirmation, setPhoneConfirmation }}>
      {children}
    </AuthFlowContext.Provider>
  );
}

export function useAuthFlow() {
  const ctx = useContext(AuthFlowContext);
  if (!ctx) {
    throw new Error('useAuthFlow must be used within AuthFlowProvider');
  }
  return ctx;
}
