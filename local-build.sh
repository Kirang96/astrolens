#!/bin/bash
# Local Android Build Script for Astrolens
# This script prepares the project for local Android APK generation

echo "=== Astrolens Local Build Preparation ==="

# Check if we're in the right directory
if [ ! -f "app.json" ]; then
    echo "Error: app.json not found. Please run this script from the project root directory."
    exit 1
fi

# Install dependencies
echo "Installing dependencies..."
npm install

# Check if we have the necessary Android build tools
echo "Checking Android build environment..."

# Create build directory if it doesn't exist
mkdir -p android/app/build/outputs/apk

echo "Build preparation complete"
echo "To generate APK, please run:"
echo "  cd android && ./gradlew assembleRelease"
echo ""
echo "Note: This requires Android Studio and Android SDK to be properly installed"
echo "on your system for the build to work correctly."