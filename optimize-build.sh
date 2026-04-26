#!/bin/bash
# Build optimization script for Astrolens

echo "=== Astrolens Build Optimization ==="

# Clean cache
echo "Cleaning build cache..."
npm run clean

# Check if .easignore exists
if [ -f ".easignore" ]; then
    echo ".easignore file exists - good!"
else
    echo "Warning: .easignore file not found. Please create it for optimal builds."
fi

# Show current directory size
echo "Current directory size:"
du -sh . 2>/dev/null || echo "Size information not available"

echo "=== Optimization complete ==="