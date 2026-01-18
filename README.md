# {{PROJECT_NAME}}

> **This is a template.** Replace all {{VARIABLES}} with your project details. See `SETUP.md` for initialization guide.

A production-ready Next.js 15 + Supabase PWA starter template with AI-assisted development via Claude Code.

---

## Features

- ✅ **Next.js 15** - App Router, Server Components, Server Actions
- ✅ **PWA Support** - Offline-first, installable, service worker with caching
- ✅ **Supabase** - Database, Auth, Storage, Real-time
- ✅ **TypeScript** - Strict mode for type safety
- ✅ **Tailwind CSS** - Utility-first styling
- ✅ **Claude Code** - AI-assisted development with 5 MCP servers
- ✅ **OpenSpec** - Spec-driven development workflow
- ✅ **Complete Docs** - Architecture, development guide, project context

---

## Quick Start

```bash
# 1. Clone (or use as template)
git clone {{REPO_URL}}
cd {{PROJECT_NAME}}

# 2. Initialize template (replace all {{VARIABLES}})
./scripts/init-template.sh
# This updates package.json, manifest.json, and docs

# 3. Install dependencies
npm install

# 4. Add app icons (see public/ICONS.md)
# Place icon-192x192.png, icon-512x512.png, etc. in public/

# 5. Configure environment
cp .env.example .env.local
# Edit .env.local with your Supabase credentials

# 6. Start development
npm run dev
```

Visit **http://localhost:3000**

**First time setup?** See **[SETUP.md](./SETUP.md)** for complete guide.

---

## Documentation

| File | Purpose |
|------|---------|
| **[SETUP.md](./SETUP.md)** | First-time setup guide (start here!) |
| **[CHANGELOG.md](./CHANGELOG.md)** | Version history and release notes |
| **[.claude/claude.md](./.claude/claude.md)** | Project guide for Claude AI and developers |
| **[.claude/architecture.md](./.claude/architecture.md)** | System architecture and technical design |
| **[.claude/DEVELOPMENT.md](./.claude/DEVELOPMENT.md)** | Development workflows and standards |
| **[.claude/MCP_SETUP.md](./.claude/MCP_SETUP.md)** | MCP server configuration guide |
| **[.claude/PWA.md](./.claude/PWA.md)** | Progressive Web App features and configuration |
| **[.claude/THEME.md](./.claude/THEME.md)** | Theme system (light/dark mode) guide |
| **[.claude/RESPONSIVE_DESIGN.md](./.claude/RESPONSIVE_DESIGN.md)** | Responsive design & cross-platform guide |

---

## Tech Stack

**Frontend:**
- Next.js 15 (React 19, App Router)
- TypeScript
- Tailwind CSS
- PWA (Progressive Web App)

**Backend:**
- Supabase (PostgreSQL, Auth, Storage)
- Server Actions
- Row Level Security (RLS)

**PWA Features:**
- Service Worker with Workbox
- Offline support with fallback page
- App manifest with customizable icons
- Install prompt component
- Smart caching strategies

**Development:**
- Claude Code + 5 MCP servers
- ESLint + TypeScript strict mode
- Playwright (for testing)
- OpenSpec (for spec-driven development)

---

## Scripts

```bash
npm run dev          # Start dev server (http://localhost:3000)
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # TypeScript type checking
```

---

## Project Structure

```
{{PROJECT_NAME}}/
├── app/                # Next.js App Router (routes & pages)
├── components/         # React components
│   └── ui/            # Reusable UI components
├── lib/               # Utilities and helpers
│   ├── supabase/     # Supabase client utilities
│   └── utils.ts      # Helper functions
├── types/             # TypeScript type definitions
├── .claude/           # Claude Code configuration & docs
│   ├── claude.md      # Main project guide
│   ├── architecture.md # System architecture
│   └── DEVELOPMENT.md  # Developer workflows
└── openspec/          # Spec-driven development (optional)
```

---

## MCP Servers

This template includes 5 pre-configured MCP servers for Claude Code:

| Server | Purpose |
|--------|---------|
| **Context7** | Library documentation lookup |
| **Playwright** | Browser automation for testing |
| **Next.js DevTools** | Runtime diagnostics and debugging |
| **Filesystem** | File operations |
| **Supabase** | Database operations |

See [.claude/MCP_SETUP.md](./.claude/MCP_SETUP.md) for setup details.

---

## Environment Variables

Required in `.env.local`:

```bash
# Application
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Supabase (get from https://supabase.com/dashboard)
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=xxx
SUPABASE_SERVICE_ROLE_KEY=xxx
```

See `.env.example` for all available options.

---

## Development Workflow

```bash
# 1. Create feature branch
git checkout -b feature/your-feature

# 2. Make changes

# 3. Test
npm run lint
npm run type-check

# 4. Commit (use conventional commits)
git commit -m "feat: add your feature"

# 5. Push and create PR
git push origin feature/your-feature
```

See [.claude/DEVELOPMENT.md](./.claude/DEVELOPMENT.md) for detailed workflows.

---

## Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Add environment variables in Vercel dashboard.

### Other Platforms

1. Build: `npm run build`
2. Start: `npm start`
3. Set environment variables
4. Configure domain

---

## Using This Template

### Option 1: Use as GitHub Template
1. Click "Use this template" on GitHub
2. Create your new repository
3. Clone and follow SETUP.md

### Option 2: Manual Setup
1. Clone this repository
2. Run `npm run init` to initialize
3. Follow prompts to configure
4. See SETUP.md for details

---

## License

MIT License - Use freely for any project.

---

## Support

- **Documentation:** See files in `.claude/` directory
- **Issues:** Create a GitHub issue
- **Discussions:** Use GitHub Discussions

---

**Template Version:** 1.0.0
**Last Updated:** {{DATE}}
**Created by:** [Your Name / Organization]

---

### Next Steps

1. **Read [SETUP.md](./SETUP.md)** - Complete first-time setup
2. **Fill out [.claude/claude.md](./.claude/claude.md)** - Add project details
3. **Customize for your needs** - Remove what you don't need
4. **Start building!** 🚀
