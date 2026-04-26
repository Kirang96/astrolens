@echo off
REM Simple Android APK Build Script for Astrolens
REM This script builds the Android APK locally

echo === Astrolens Local APK Build ===

REM Check if we're in the right directory
if not exist "app.json" (
    echo Error: app.json not found. Please run this script from the project root directory.
    exit /b 1
)

echo Installing dependencies...
npm install

echo.
echo Dependencies installed successfully
echo.

echo Building APK using Gradle...
echo This may take several minutes...

REM Navigate to android directory
cd android

REM Check if gradlew.bat exists
if exist "gradlew.bat" (
    echo Building release APK...
    gradlew.bat assembleRelease
    echo.
    echo Build completed! 
    echo Your APK is located at:
    echo android\app\build\outputs\apk\release\app-release.apk
) else (
    echo Error: gradlew.bat not found in android directory
    echo Please make sure Android Studio is properly installed and Android SDK is configured
)

pause