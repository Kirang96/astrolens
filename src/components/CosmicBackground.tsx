import React from 'react';
import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface CosmicBackgroundProps {
  children: React.ReactNode;
}

export function CosmicBackground({ children }: CosmicBackgroundProps) {
  return (
    <LinearGradient
      colors={['#0A0A1A', '#1A0B2E', '#0A0A1A']}
      style={StyleSheet.absoluteFillObject}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      {/* Real app could use particles here. We'll use a blurred radial gradient or standard view. */}
      {children}
    </LinearGradient>
  );
}
