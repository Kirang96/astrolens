# PowerShell script to build Android APK for Astrolens
# This script should be run from the project root directory

Write-Host "=== Astrolens Local APK Build ==="

# Check if we're in the right directory
if (-not (Test-Path "app.json")) {
    Write-Host "Error: app.json not found. Please run this script from the project root directory." -ForegroundColor Red
    exit 1
}

Write-Host "Installing dependencies..."
npm install

Write-Host "Dependencies installed successfully"

Write-Host "Building APK using Gradle..."
Write-Host "This may take several minutes..."

# Change to android directory
Set-Location android

# Check if gradlew.bat exists
if (Test-Path "gradlew.bat") {
    Write-Host "Building release APK..."
    .\gradlew.bat assembleRelease
    Write-Host ""
    Write-Host "Build completed!" -ForegroundColor Green
    Write-Host "Your APK is located at:" -ForegroundColor Green
    Write-Host "android\app\build\outputs\apk\release\app-release.apk" -ForegroundColor Green
} else {
    Write-Host "Error: gradlew.bat not found in android directory" -ForegroundColor Red
    Write-Host "Please make sure Android Studio is properly installed and Android SDK is configured" -ForegroundColor Red
}

Write-Host "Press any key to continue..."
$null = $host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")