@echo off
REM Local Android Build Script for Astrolens
REM This script prepares the project for local Android APK generation on Windows

echo === Astrolens Local Build Preparation ===

REM Check if we're in the right directory
if not exist "app.json" (
    echo Error: app.json not found. Please run this script from the project root directory.
    exit /b 1
)

echo Installing dependencies...
npm install

echo.
echo Build preparation complete
echo.
echo To generate APK, please run:
echo   cd android
echo   gradlew.bat assembleRelease
echo.
echo Note: This requires Android Studio and Android SDK to be properly installed
echo on your Windows system for the build to work correctly.
echo.
echo Your APK will be generated at:
echo android\app\build\outputs\apk\release\app-release.apk

pause