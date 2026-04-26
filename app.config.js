// Load local `.env` during EAS builds and local runs.
require('dotenv').config();

module.exports = ({ config }) => {
  return {
    ...config,
    name: "AstroLens",
    slug: "astrolens",
    version: "1.0.0",
    scheme: "astrolens",
    orientation: "portrait",
    icon: "./assets/icon.png",
    userInterfaceStyle: "light",
    ios: {
      supportsTablet: true,
      bundleIdentifier: "com.astrolens.app"
    },
    android: {
      adaptiveIcon: {
        foregroundImage: "./assets/adaptive-icon.png",
        backgroundColor: "#0A0A1A"
      },
      package: "com.astrolens.app",
      permissions: [
        "android.permission.CAMERA",
        "android.permission.RECORD_AUDIO"
      ]
    },
    plugins: [
      [
        "expo-camera",
        {
          "cameraPermission": "Allow AstroLens to access your camera to scan your palm."
        }
      ],
      "expo-font",
      [
        "expo-build-properties",
        {
          "android": {
            "newArchEnabled": true,
            "ndkVersion": "26.1.10909125"
          }
        }
      ]
    ],
    extra: {
      firebaseApiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
      firebaseAuthDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
      firebaseProjectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
      firebaseStorageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
      firebaseMessagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
      firebaseAppId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
      geminiApiKey: process.env.EXPO_PUBLIC_GEMINI_API_KEY,
      revenueCatApple: process.env.EXPO_PUBLIC_REVENUECAT_APPLE_KEY,
      revenueCatGoogle: process.env.EXPO_PUBLIC_REVENUECAT_GOOGLE_KEY,
      eas: {
        projectId: "b8441c8f-933f-40ea-acc0-1456aa40a760"
      }
    }
  };
};
