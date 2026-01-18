#!/bin/bash
# pre-bash.sh - Runs BEFORE every bash command
#
# Use this hook to:
# - Validate commands before execution
# - Check preconditions
# - Log command attempts
# - Block dangerous operations
#
# Available environment variables:
# - CLAUDE_BASH_COMMAND: The command that will be executed
# - CLAUDE_BASH_DESCRIPTION: The description of the command
#
# Exit codes:
# - 0: Allow the command to proceed
# - Non-zero: Block the command with error message

# Example: Log all bash commands
# echo "[$(date)] Running: $CLAUDE_BASH_COMMAND" >> .claude/bash-commands.log

# Example: Prevent accidental deletion of important files
# if [[ "$CLAUDE_BASH_COMMAND" == *"rm -rf /"* ]]; then
#   echo "ERROR: Dangerous deletion command blocked!"
#   exit 1
# fi

# Example: Check if package.json exists before npm commands
# if [[ "$CLAUDE_BASH_COMMAND" == npm* ]] && [[ ! -f package.json ]]; then
#   echo "ERROR: No package.json found in current directory"
#   exit 1
# fi

# Example: Warn before production deployments
# if [[ "$CLAUDE_BASH_COMMAND" == *"vercel --prod"* ]]; then
#   echo "WARNING: This will deploy to production!"
#   # Still allow it, but warn
# fi

# By default, allow all commands
exit 0
