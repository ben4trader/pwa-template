#!/bin/bash

# PWA Setup Script
# This script helps you customize the PWA template for your project

set -e

echo "🚀 PWA Template Setup"
echo "====================="
echo ""

# Get app name
read -p "Enter your app name (e.g., 'My Awesome App'): " APP_NAME
if [ -z "$APP_NAME" ]; then
    APP_NAME="My App"
fi

# Get short name
read -p "Enter short name (e.g., 'MyApp', max 12 chars): " SHORT_NAME
if [ -z "$SHORT_NAME" ]; then
    SHORT_NAME="App"
fi

# Get description
read -p "Enter app description: " APP_DESCRIPTION
if [ -z "$APP_DESCRIPTION" ]; then
    APP_DESCRIPTION="A Progressive Web App"
fi

# Get theme color
read -p "Enter theme color (hex, e.g., '#667eea'): " THEME_COLOR
if [ -z "$THEME_COLOR" ]; then
    THEME_COLOR="#000000"
fi

# Get background color
read -p "Enter background color (hex, e.g., '#ffffff'): " BG_COLOR
if [ -z "$BG_COLOR" ]; then
    BG_COLOR="#ffffff"
fi

echo ""
echo "📝 Updating files..."

# Update manifest.json
if [ -f "public/manifest.json" ]; then
    sed -i.bak "s/{{APP_NAME}}/$APP_NAME/g" public/manifest.json
    sed -i.bak "s/{{SHORT_NAME}}/$SHORT_NAME/g" public/manifest.json
    sed -i.bak "s/{{APP_DESCRIPTION}}/$APP_DESCRIPTION/g" public/manifest.json
    sed -i.bak "s/\"theme_color\": \"#000000\"/\"theme_color\": \"$THEME_COLOR\"/g" public/manifest.json
    sed -i.bak "s/\"background_color\": \"#ffffff\"/\"background_color\": \"$BG_COLOR\"/g" public/manifest.json
    rm public/manifest.json.bak
    echo "✅ Updated public/manifest.json"
fi

# Update offline.html
if [ -f "public/offline.html" ]; then
    sed -i.bak "s/{{APP_NAME}}/$APP_NAME/g" public/offline.html
    rm public/offline.html.bak
    echo "✅ Updated public/offline.html"
fi

# Update app/layout.tsx theme color
if [ -f "app/layout.tsx" ]; then
    sed -i.bak "s/themeColor: \"#000000\"/themeColor: \"$THEME_COLOR\"/g" app/layout.tsx
    rm app/layout.tsx.bak
    echo "✅ Updated app/layout.tsx"
fi

# Update package.json
if [ -f "package.json" ]; then
    read -p "Enter package name (kebab-case, e.g., 'my-awesome-app'): " PKG_NAME
    if [ -n "$PKG_NAME" ]; then
        sed -i.bak "s/\"name\": \"nextjs-supabase-template\"/\"name\": \"$PKG_NAME\"/g" package.json
        rm package.json.bak
        echo "✅ Updated package.json"
    fi
fi

echo ""
echo "✨ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Add your app icons to public/ directory (see public/ICONS.md)"
echo "2. Run 'npm install' to install dependencies"
echo "3. Configure Supabase (see SETUP.md)"
echo "4. Run 'npm run dev' to start development"
echo ""
echo "📚 Documentation:"
echo "   - SETUP.md - Complete setup guide"
echo "   - PWA.md - PWA features and configuration"
echo "   - README.md - Project overview"
echo ""
