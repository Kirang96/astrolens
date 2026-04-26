import React, { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Ionicons } from '@expo/vector-icons';
import { CosmicBackground } from '../../components/CosmicBackground';
import { GlassCard } from '../../components/GlassCard';
import { PremiumGate } from '../../components/PremiumGate';

export function PalmScanScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [photo, setPhoto] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const cameraRef = useRef<any>(null);

  if (!permission) return <View />;

  if (!permission.granted) {
    return (
      <CosmicBackground>
        <SafeAreaView className="flex-1 justify-center items-center px-6">
          <Text className="text-white text-center mb-6 text-lg">
            We need camera access to read your palm lines.
          </Text>
          <TouchableOpacity 
            className="bg-primary px-8 py-4 rounded-full"
            onPress={requestPermission}
          >
            <Text className="text-white font-bold tracking-widest">GRANT PERMISSION</Text>
          </TouchableOpacity>
        </SafeAreaView>
      </CosmicBackground>
    );
  }

  const takePicture = async () => {
    if (cameraRef.current) {
      setIsScanning(true);
      const data = await cameraRef.current.takePictureAsync();
      setPhoto(data.uri);
      // In a real app we'd upload to Firebase Storage here and poll for CF completion
      setTimeout(() => setIsScanning(false), 3000);
    }
  };

  const resetCamera = () => setPhoto(null);

  if (photo) {
    return (
      <CosmicBackground>
        <SafeAreaView className="flex-1">
          <ScrollView className="flex-1 px-6 pt-6">
            <View className="flex-row items-center mb-6 justify-between">
              <Text className="text-text text-3xl font-serif">Palm Reading</Text>
              <TouchableOpacity onPress={resetCamera}>
                <Ionicons name="refresh" size={24} color="white" />
              </TouchableOpacity>
            </View>

            <Image 
              source={{ uri: photo }} 
              className="w-full h-64 rounded-2xl mb-8 border-2 border-primary/50 opacity-80" 
              resizeMode="cover"
            />

            {isScanning ? (
              <View className="items-center justify-center py-10">
                <Text className="text-accent text-2xl animate-spin mb-4">✨</Text>
                <Text className="text-white font-serif text-lg">Analyzing palm lines...</Text>
              </View>
            ) : (
              <View className="mb-24">
                <Text className="text-primary text-sm font-bold tracking-widest mb-4">THE HEART LINE</Text>
                <GlassCard className="mb-6">
                  <Text className="text-white/90 leading-6">Your heart line shows a deep capacity for empathy. The upward curve near your index finger suggests highly idealistic approach to romance.</Text>
                </GlassCard>

                <Text className="text-primary text-sm font-bold tracking-widest mb-4">THE LIFE & HEAD LINES</Text>
                <PremiumGate>
                  <GlassCard className="mb-6">
                    <Text className="text-white/90 leading-6 mb-4"><Text className="font-bold">Head Line:</Text> A sharp, straight head line reveals a highly logical and analytical mind. You process information quickly and pragmatically.</Text>
                    <Text className="text-white/90 leading-6"><Text className="font-bold">Life Line:</Text> The prominent, unbroken curve of your life line indicates strong vitality and resilience through major life transitions.</Text>
                  </GlassCard>
                </PremiumGate>
              </View>
            )}
          </ScrollView>
        </SafeAreaView>
      </CosmicBackground>
    );
  }

  // Camera View
  return (
    <View className="flex-1 bg-black">
      <CameraView 
        style={{ flex: 1 }} 
        facing="back"
        ref={cameraRef}
      >
        <SafeAreaView className="flex-1 justify-between p-6">
          <Text className="text-white text-center text-xl font-serif bg-black/50 py-2 rounded-xl border border-white/10 mt-10">
            Align your right hand
          </Text>
          
          <View className="flex-1 justify-center items-center">
            {/* Outline placeholder */}
            <View className="w-64 h-80 border-2 border-dashed border-white/50 rounded-full" />
          </View>

          <TouchableOpacity 
            className="self-center w-20 h-20 bg-white/20 rounded-full border-4 border-white justify-center items-center mb-10"
            onPress={takePicture}
          >
            <View className="w-16 h-16 bg-white rounded-full" />
          </TouchableOpacity>
        </SafeAreaView>
      </CameraView>
    </View>
  );
}
