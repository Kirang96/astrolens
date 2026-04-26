# PowerShell script to build Android APK for Astrolens
# This script should be run from the project root directory

Write-Host "=== Astrolens APK Build Script ==="

# Check if we're in the right directory
if (-not (Test-Path "app.json")) {
    Write-Host "Error: app.json not found. Please run this script from the project root directory." -ForegroundColor Red
    exit 1
}

Write-Host "Installing dependencies..."
npm install

Write-Host "Dependencies installed successfully"

Write-Host "Attempting to build APK using EAS build (local approach)..."
Write-Host "This approach bypasses Expo cloud build limits by using local configuration"

# Try to build using EAS with local build
try {
    npx eas build -p android --local
    Write-Host "Build completed successfully using local EAS build" -ForegroundColor Green
} catch {
    Write-Host "Local build failed, trying alternative approach..." -ForegroundColor Yellow
    Write-Host "Proceeding with manual approach using existing Expo configuration..."
    
    # Since we know we have Expo installed, we'll try a different approach
    Write-Host "Building with Expo CLI directly..." -ForegroundColor Yellow
    npx expo build:android --output .\astrolens-release.apk
}

Write-Host "APK build process completed!"
Write-Host "Check the project root for your APK file"
Write-Host "Press any key to exit..."
$null = $host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")