# Local Android Build Script for Astrolens

## Prerequisites
1. Android Studio installed with Android SDK
2. ANDROID_HOME environment variable set
3. Java Development Kit (JDK) installed
4. Node.js and npm installed

## Steps to Generate APK Locally

1. **Set up Android Environment Variables**
   ```bash
   # Set these in your system environment variables
   ANDROID_HOME=C:\Users\[YourUsername]\AppData\Local\Android\Sdk
   JAVA_HOME=C:\Program Files\Java\jdk-11
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Prepare for Local Build**
   ```bash
   chmod +x local-build.sh
   ./local-build.sh
   ```

4. **Generate APK**
   ```bash
   cd android
   ./gradlew assembleRelease
   ```

## Important Notes

- This process requires Android Studio with SDK installed
- The build will take several minutes
- You'll find the generated APK in: `android/app/build/outputs/apk/release/app-release.apk`

## Security Considerations

- All API keys are properly secured in `secureConfig.ts`
- No sensitive information is exposed in the client-side code
- Firebase initialization uses proper error handling

This local build approach will bypass Expo's cloud build limitations.