# MCP Setup Guide

Quick guide for setting up MCP servers with Claude Code.

---

## Our Configuration

**File:** `.mcp.json` (project root)

We have **5 pre-configured MCP servers**:

1. **Context7** - Library documentation
2. **Playwright** - Browser automation
3. **Next.js DevTools** - Runtime diagnostics
4. **Filesystem** - File operations
5. **Supabase** - Database operations

```json
{
  "mcpServers": {
    "context7": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@upstash/context7-mcp@latest"]
    },
    "playwright": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@playwright/mcp@latest"],
      "env": { "BROWSER": "chromium" }
    },
    "next-devtools": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "next-devtools-mcp@latest"]
    },
    "filesystem": {
      "type": "stdio",
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-filesystem",
        "."
      ]
    },
    "supabase": {
      "type": "http",
      "url": "https://mcp.supabase.com/mcp"
    }
  }
}
```

---

## Installation

### Playwright (requires browser binaries)
```bash
npx playwright install chromium
```

### Supabase (requires authentication)
First use triggers OAuth browser login. Authenticate and select your project.

### All others
Auto-install on first use via `npx`.

---

## Usage

**Context7:** Add `use context7` to prompts for library docs

**Playwright:** `"Open localhost:3000 in browser"`

**Next.js DevTools:** Start dev server, ask about errors/routes

**Filesystem:** Auto-available for files in current project directory

**Supabase:** `"Show all tables in database"`

---

## Troubleshooting

**MCP not loading:**
1. Restart Claude Code
2. Verify `.mcp.json` is valid JSON: `cat .mcp.json | jq`
3. Run: `claude mcp list`

**Playwright browser error:**
```bash
npx playwright install chromium
```

**Supabase not working:**
- Use HTTP transport (not stdio or sse)
- Complete OAuth authentication on first use
- Select your Supabase project from the list

**Adding Supabase manually:**
```bash
claude mcp remove supabase
claude mcp add --scope project --transport http supabase "https://mcp.supabase.com/mcp"
```

**Filesystem access issues:**
- The filesystem MCP is scoped to the current project directory (`.`)
- It cannot access files outside the project
- Check `.claudeignore` if files are being excluded

---

## Commands

```bash
claude mcp list          # List all MCPs
claude mcp add [name]    # Add MCP
claude mcp remove [name] # Remove MCP
```

---

**Last Updated:** January 17, 2026
