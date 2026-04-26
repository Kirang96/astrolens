#!/bin/bash
# Deployment script for Astrolens Expo project

echo "Preparing to build APK for Astrolens..."

# Check if we're in the right directory
if [ ! -f "app.json" ]; then
  echo "Error: app.json not found. Are you in the correct directory?"
  exit 1
fi

echo "Project structure verified"

# Install dependencies if needed
echo "Installing project dependencies..."
npm install

echo "Dependencies installed"

# Build for Android
echo "Building APK for Android..."
expo build:android --output ./build/astrolens.apk

echo "Build process completed"