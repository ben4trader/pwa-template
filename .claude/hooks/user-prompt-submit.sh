#!/bin/bash
# user-prompt-submit.sh - Runs when user submits a prompt
#
# Use this hook to:
# - Log user interactions
# - Check project state before AI responds
# - Run automated checks
# - Prepare context for AI
#
# Available environment variables:
# - CLAUDE_USER_PROMPT: The prompt submitted by the user
# - CLAUDE_SESSION_ID: Unique session identifier
#
# Exit codes:
# - 0: Continue normally
# - Non-zero: Show error message to user

# Example: Log all prompts for analytics
# echo "[$(date)] User prompt: $CLAUDE_USER_PROMPT" >> .claude/prompts.log

# Example: Auto-run type checking on coding questions
# if [[ "$CLAUDE_USER_PROMPT" == *"fix"* ]] || [[ "$CLAUDE_USER_PROMPT" == *"error"* ]]; then
#   echo "Running type check before analyzing..."
#   npm run type-check --silent
# fi

# Example: Remind about uncommitted changes
# if git status --porcelain | grep -q '^'; then
#   echo "⚠️ You have uncommitted changes. Consider committing before proceeding."
# fi

# Example: Check if dependencies are installed
# if [[ ! -d "node_modules" ]]; then
#   echo "⚠️ node_modules not found. Run 'npm install' first."
# fi

# By default, allow prompt processing
exit 0
