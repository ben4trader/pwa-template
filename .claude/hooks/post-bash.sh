#!/bin/bash
# post-bash.sh - Runs AFTER every bash command
#
# Use this hook to:
# - Log command results
# - Send notifications
# - Trigger follow-up actions
# - Generate reports
#
# Available environment variables:
# - CLAUDE_BASH_COMMAND: The command that was executed
# - CLAUDE_BASH_DESCRIPTION: The description of the command
# - CLAUDE_BASH_EXIT_CODE: Exit code of the command (0 = success)
# - CLAUDE_BASH_OUTPUT: Output from the command
#
# Exit codes:
# - 0: Success (doesn't affect the original command's result)
# - Non-zero: Log the error but don't affect original command

# Example: Log successful builds
# if [[ "$CLAUDE_BASH_COMMAND" == *"npm run build"* ]] && [[ "$CLAUDE_BASH_EXIT_CODE" == "0" ]]; then
#   echo "[$(date)] Build completed successfully" >> .claude/builds.log
# fi

# Example: Notify on test failures
# if [[ "$CLAUDE_BASH_COMMAND" == *"npm test"* ]] && [[ "$CLAUDE_BASH_EXIT_CODE" != "0" ]]; then
#   echo "⚠️ Tests failed! Check the output above."
# fi

# Example: Auto-format on successful linting
# if [[ "$CLAUDE_BASH_COMMAND" == *"npm run lint"* ]] && [[ "$CLAUDE_BASH_EXIT_CODE" == "0" ]]; then
#   echo "✓ Lint passed!"
# fi

# Example: Track deployment history
# if [[ "$CLAUDE_BASH_COMMAND" == *"vercel"* ]] && [[ "$CLAUDE_BASH_EXIT_CODE" == "0" ]]; then
#   echo "[$(date)] Deployed to Vercel" >> .claude/deployments.log
# fi

# By default, succeed silently
exit 0
