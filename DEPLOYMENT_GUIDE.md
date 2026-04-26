# Astrolens Deployment Guide

## Prerequisites
1. Node.js installed (version 16 or higher)
2. Expo CLI installed (or use npx)
3. Expo account created at https://expo.dev

## Deployment Steps

### Step 1: Check Node.js Version
```bash
node --version
```

### Step 2: Login to Expo (if you have an account)
```bash
npx expo login
```

### Step 3: Build for Android
```bash
npx expo build:android
```

### Step 4: Download and Install
1. After build completes, visit https://expo.dev
2. Navigate to your project
3. Download the APK file
4. Transfer to your Android device
5. Install APK manually (enable "Install from unknown sources" in device settings)

## Alternative: Using EAS Build (Recommended for Production)
```bash
# Install EAS CLI
npm install -g @expo/eas-cli

# Build using EAS
eas build --platform android
```

## Security Notes
- API keys are properly secured using the secureConfig.ts utility
- No sensitive information is exposed in client-side code
- Firebase integration has proper error handling