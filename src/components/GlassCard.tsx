import React from 'react';
import { View, ViewProps } from 'react-native';

export function GlassCard({
  children,
  className = '',
  ...props
}: ViewProps & { children?: React.ReactNode; className?: string }) {
  return (
    <View 
      className={`bg-card rounded-2xl border border-white/10 p-4 shadow-lg backdrop-blur-md ${className}`} 
      {...props}
    >
      {children}
    </View>
  );
}
