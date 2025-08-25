#!/bin/bash

# Move Better Book Reader Chrome Extension to fun_projects
# Run this script from Terminal to move the extension

SOURCE_DIR="/Users/taslim/Desktop/thinking-partner/think-center/collaborations/better-book-reader"
TARGET_DIR="/Users/taslim/Desktop/fun_projects/my_chrome_extensions/better-book-reader"

echo "📦 Moving Better Book Reader Extension..."

# Create target directories
mkdir -p "/Users/taslim/Desktop/fun_projects/my_chrome_extensions"

# Copy the extension folder
cp -r "$SOURCE_DIR" "$TARGET_DIR"

# Check if successful
if [ -d "$TARGET_DIR" ]; then
    echo "✅ Successfully moved to: $TARGET_DIR"
    echo ""
    echo "📝 Next steps:"
    echo "1. Open Chrome and go to: chrome://extensions/"
    echo "2. Remove the old extension if loaded"
    echo "3. Click 'Load unpacked'"
    echo "4. Select: $TARGET_DIR"
    echo ""
    echo "🗑️  To remove the old copy, run:"
    echo "rm -rf $SOURCE_DIR"
else
    echo "❌ Move failed. Please check permissions."
fi