#!/bin/bash

# Template Initialization Script
# This script replaces all {{TEMPLATE_VARIABLES}} with user-provided values

set -e

echo "============================================"
echo "  Template Initialization Script"
echo "============================================"
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to prompt for input with default
prompt_input() {
    local prompt_text=$1
    local default_value=$2
    local user_input

    if [ -n "$default_value" ]; then
        read -p "$prompt_text [$default_value]: " user_input
        echo "${user_input:-$default_value}"
    else
        read -p "$prompt_text: " user_input
        echo "$user_input"
    fi
}

echo -e "${BLUE}Let's set up your new project!${NC}"
echo ""

# Gather information
PROJECT_NAME=$(prompt_input "Project name (kebab-case)" "my-app")
APP_NAME=$(prompt_input "Full app name" "My App")
SHORT_NAME=$(prompt_input "Short app name (12 chars max)" "${APP_NAME:0:12}")
APP_DESCRIPTION=$(prompt_input "App description" "A Next.js PWA built with Supabase")
REPO_URL=$(prompt_input "Repository URL (optional)" "")
DATE=$(date +"%Y-%m-%d")

echo ""
echo -e "${YELLOW}Review your inputs:${NC}"
echo "  Project name: $PROJECT_NAME"
echo "  App name: $APP_NAME"
echo "  Short name: $SHORT_NAME"
echo "  Description: $APP_DESCRIPTION"
echo "  Repository: ${REPO_URL:-"Not set"}"
echo ""

read -p "Proceed with these values? (y/n): " confirm
if [ "$confirm" != "y" ]; then
    echo "Aborted."
    exit 1
fi

echo ""
echo -e "${BLUE}Replacing template variables...${NC}"

# Files to update
FILES=(
    "package.json"
    "README.md"
    ".claude/claude.md"
    ".claude/architecture.md"
    "public/manifest.json"
)

# Backup original files
echo "Creating backups..."
for file in "${FILES[@]}"; do
    if [ -f "$file" ]; then
        cp "$file" "$file.backup"
    fi
done

# Replace variables in each file
for file in "${FILES[@]}"; do
    if [ -f "$file" ]; then
        echo "  Updating $file..."

        # Use sed to replace template variables
        sed -i.tmp "s/{{PROJECT_NAME}}/$PROJECT_NAME/g" "$file"
        sed -i.tmp "s/{{APP_NAME}}/$APP_NAME/g" "$file"
        sed -i.tmp "s/{{SHORT_NAME}}/$SHORT_NAME/g" "$file"
        sed -i.tmp "s/{{APP_DESCRIPTION}}/$APP_DESCRIPTION/g" "$file"
        sed -i.tmp "s|{{REPO_URL}}|$REPO_URL|g" "$file"
        sed -i.tmp "s/{{DATE}}/$DATE/g" "$file"

        # Clean up tmp files
        rm -f "$file.tmp"
    fi
done

echo ""
echo -e "${GREEN}✓ Template variables replaced!${NC}"
echo ""
echo -e "${BLUE}Next steps:${NC}"
echo "  1. Review the updated files"
echo "  2. Add app icons to public/ directory (see public/ICONS.md)"
echo "  3. Run: npm install"
echo "  4. Set up Supabase and update .env.local"
echo "  5. Run: npm run dev"
echo ""
echo -e "${YELLOW}Note: Backup files (.backup) have been created.${NC}"
echo "      Delete them after verifying everything looks good:"
echo "      rm -f package.json.backup README.md.backup .claude/*.backup public/manifest.json.backup"
echo ""
echo -e "${GREEN}Happy coding! 🚀${NC}"
