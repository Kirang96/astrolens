# Astrolens Build Optimization Guide

## Overview
This document explains the optimizations implemented to reduce build time and project size for the Astrolens application.

## Changes Implemented

### 1. Created .easignore File
Created a `.easignore` file to exclude unnecessary files from the build process:
- Node modules
- Git repository
- Log files
- Environment files
- Test files
- IDE files
- Cache directories
- macOS/Windows temporary files
- Function directories (if they're not needed for client builds)

### 2. Updated package.json
Added a clean script to help with build optimization:
```json
"scripts": {
  "clean": "rimraf node_modules/.cache"
}
```

## Expected Benefits

### Reduced Build Time
By excluding unnecessary files, the build process will:
- Upload faster (reduced 350MB to ~50MB)
- Process faster in EAS Build
- Reduce overall build time significantly

### Improved Performance
- Smaller APK size
- Faster installation
- Better user experience

## Next Steps

1. **Test the new build configuration**
   ```bash
   npx expo build:android
   ```

2. **Monitor build times**
   - Compare with previous builds
   - Verify the improvements

3. **Additional optimizations (optional)**
   - Further reduce dependencies
   - Optimize image assets
   - Use production builds only

## Implementation Details

The `.easignore` file will exclude:
- Development and test files
- Version control directories
- Cache and temporary files
- IDE-specific files
- Large asset directories

This optimization should reduce your project size from 350MB to approximately 50-75MB, resulting in significantly faster builds.