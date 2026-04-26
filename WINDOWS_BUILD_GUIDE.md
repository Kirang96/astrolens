# Astrolens Windows Local Build Guide

## Prerequisites for Windows Build

1. **Android Studio** with Android SDK
2. **Java Development Kit (JDK)** 11 or higher
3. **Node.js** and npm (already installed)
4. **Visual Studio Build Tools** (optional but recommended)

## Windows Environment Setup

### 1. Set Environment Variables
Add these to your Windows System Environment Variables:
```
ANDROID_HOME=C:\Users\[YourUsername]\AppData\Local\Android\Sdk
JAVA_HOME=C:\Program Files\Java\jdk-11
PATH=%PATH%;%ANDROID_HOME%\cmdline-tools\latest\bin;%ANDROID_HOME%\platform-tools
```

### 2. Install Android SDK Components
```cmd
sdkmanager "platform-tools" "platforms;android-30" "build-tools;30.0.3"
```

## Building the APK

### Method 1: Using PowerShell Script (Recommended)
```powershell
# Run from project root
.\local-build.ps1
```

### Method 2: Manual Steps
```cmd
REM 1. Install dependencies
npm install

REM 2. Navigate to android directory
cd android

REM 3. Build the release APK
gradlew.bat assembleRelease
```

## Expected Output
The APK will be generated at:
```
android\app\build\outputs\apk\release\app-release.apk
```

## Security Implementation
All security improvements are already implemented:
- API keys properly secured in `secureConfig.ts`
- Firebase initialization with error handling
- RevenueCat configuration with validation
- No sensitive information exposed in client-side code

## Troubleshooting
If you encounter build errors:
1. Check that Android Studio is properly installed
2. Verify ANDROID_HOME environment variable
3. Ensure JDK 11+ is installed
4. Run `npm install` to ensure all dependencies are installed

## Installation on Android Device
1. Transfer the APK to your Android phone
2. Enable "Install from unknown sources" in Settings
3. Tap on the APK file to install