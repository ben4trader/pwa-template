# First-Time Setup Guide

Complete guide for setting up this template for your new project.

---

## Prerequisites

- **Node.js** 18+ and npm
- **Git** for version control
- **Claude Code** CLI (optional but recommended)
- **Supabase account** (free tier available)

---

## Step 1: Clone & Customize

### 1.1 Clone the Template

```bash
git clone <your-template-repo-url> my-new-project
cd my-new-project
```

### 1.2 Remove Template Git History (Optional)

```bash
rm -rf .git
git init
git add .
git commit -m "Initial commit from template"
```

### 1.3 Initialize Template Variables

**Option A: Run the init script (Recommended)**

```bash
./scripts/init-template.sh
```

This interactive script will:
- Prompt for your project details
- Replace all `{{VARIABLES}}` in template files
- Update package.json, manifest.json, and documentation
- Create backups of modified files

**Option B: Manual replacement**

Edit these files and replace template placeholders:

**`package.json`:**
```json
{
  "name": "my-new-project",
  "version": "0.1.0",
  "description": "My awesome project description"
}
```

**`public/manifest.json`:** Replace PWA placeholders:
```json
{
  "name": "{{APP_NAME}}",
  "short_name": "{{SHORT_NAME}}",
  "description": "{{APP_DESCRIPTION}}"
}
```

**`README.md`:** Replace `{{PROJECT_NAME}}`, `{{REPO_URL}}`, `{{DATE}}`

**`.claude/claude.md`:** Replace template variables with your project details

---

## Step 2: Configure PWA Settings

### 2.1 Customize App Manifest

Edit `public/manifest.json` and replace the template placeholders:

```json
{
  "name": "Your Full App Name",
  "short_name": "YourApp",
  "description": "Your app description"
}
```

### 2.2 Add App Icons

Create app icons in the following sizes and place them in the `public/` directory:
- `icon-192x192.png` - Standard icon (192x192px)
- `icon-256x256.png` - Medium icon (256x256px)
- `icon-384x384.png` - Large icon (384x384px)
- `icon-512x512.png` - Extra large icon (512x512px)

**Quick Icon Generation:**
- Use [PWA Asset Generator](https://www.pwabuilder.com/imageGenerator) to generate all sizes
- Or use [RealFaviconGenerator](https://realfavicongenerator.net/)
- Or design your own using Figma/Sketch/Photoshop

**Icon Requirements:**
- PNG format
- Square dimensions
- Transparent or solid background
- Simple, recognizable design

### 2.3 Update Theme Colors

In `public/manifest.json`, customize the colors:
```json
{
  "background_color": "#ffffff",
  "theme_color": "#000000"
}
```

Also update in `app/layout.tsx`:
```tsx
export const viewport: Viewport = {
  themeColor: "#000000", // Match your brand color
};
```

### 2.4 Add Install Prompt (Optional)

To show the install prompt, add the component to your layout:

```tsx
// app/layout.tsx
import { InstallPrompt } from "@/components/InstallPrompt";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <InstallPrompt />
        {children}
      </body>
    </html>
  );
}
```

---

## Step 3: Install Dependencies

```bash
npm install
```

This will install:
- Next.js 15
- React 19
- Supabase client libraries
- Tailwind CSS
- TypeScript
- PWA support (next-pwa)
- And all other dependencies

---

## Step 4: Set Up Supabase

### 4.1 Create a Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Sign in or create an account
3. Click "New Project"
4. Fill in project details:
   - **Name:** Your project name
   - **Database Password:** Strong password (save this!)
   - **Region:** Choose closest to your users
5. Wait for project to initialize (~2 minutes)

### 4.2 Get Your Credentials

1. In Supabase dashboard, go to **Settings > API**
2. Copy these values:
   - **Project URL** (under "Project URL")
   - **anon/public key** (under "Project API keys")
   - **service_role key** (under "Project API keys") - SECRET!

### 4.3 Configure Environment Variables

```bash
cp .env.example .env.local
```

Edit `.env.local` and add your Supabase credentials:

```bash
# Application
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
```

### 4.4 Create Your Database Schema

In Supabase dashboard, go to **SQL Editor** and create your tables:

```sql
-- Example: Users profile table
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  avatar_url text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Enable Row Level Security
alter table profiles enable row level security;

-- Create policies
create policy "Users can view their own profile"
  on profiles for select
  using (auth.uid() = id);

create policy "Users can update their own profile"
  on profiles for update
  using (auth.uid() = id);
```

### 4.5 Generate TypeScript Types (Optional)

```bash
npx supabase gen types typescript --project-id YOUR_PROJECT_ID > types/database.ts
```

---

## Step 5: Set Up MCP Servers

### 5.1 Verify MCP Configuration

The `.mcp.json` file is already configured with 5 MCP servers:
- Context7 (library docs)
- Playwright (browser automation)
- Next.js DevTools (runtime diagnostics)
- Filesystem (file access)
- Supabase (database operations)

### 5.2 Install Playwright Browser (if using browser automation)

```bash
npx playwright install chromium
```

### 5.3 Test MCP Servers

```bash
# List all configured MCPs
claude mcp list

# Should show all 5 servers
```

See `.claude/MCP_SETUP.md` for detailed MCP documentation.

---

## Step 6: Start Development

### 6.1 Run the Dev Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 6.2 Verify Everything Works

Check that you can:
- ✅ See the app running on localhost:3000
- ✅ No TypeScript errors: `npm run type-check`
- ✅ No linting errors: `npm run lint`
- ✅ Build succeeds: `npm run build`

---

## Step 7: Customize the Template

### 7.1 Update Homepage

Edit `app/page.tsx` to create your homepage.

### 7.2 Remove Example Components (Optional)

If you don't need the example components:

```bash
# Keep the components you want, delete the rest
rm -rf components/ui/*
```

Or customize them for your needs.

### 7.3 Set Up Git Remote

```bash
# Add your repository
git remote add origin <your-repo-url>

# Push to remote
git branch -M main
git push -u origin main
```

---

## Step 8: Configure Claude Code Permissions

### 8.1 Review Settings

Check `.claude/settings.local.json` for pre-approved bash commands.

Add or remove permissions as needed:

```json
{
  "allowedPrompts": [
    {
      "tool": "Bash",
      "prompt": "your custom permission"
    }
  ]
}
```

### 8.2 Customize Hooks (Optional)

Edit files in `.claude/hooks/` to add automation:
- `pre-bash.sh` - Runs before bash commands
- `post-bash.sh` - Runs after bash commands
- `user-prompt-submit.sh` - Runs when you submit a prompt

Make sure they're executable:
```bash
chmod +x .claude/hooks/*.sh
```

---

## Step 9: Plan Your First Feature

### 9.1 Update Project Context

Edit `openspec/project.md` and fill in:
- Purpose and goals
- Domain context
- Important constraints
- External dependencies

### 9.2 Create Your First Spec (Optional)

If using OpenSpec workflow:

```bash
# With Claude Code
/openspec:proposal Add user authentication

# Or manually create in openspec/changes/
```

---

## Next Steps

### Deploy to Vercel

```bash
npm install -g vercel
vercel

# Add environment variables in Vercel dashboard
```

### Set Up GitHub

```bash
# Create repo on GitHub first, then:
git remote add origin <your-github-url>
git push -u origin main
```

### Add More Features

Start building! Use Claude Code to help:
- "Add a login page"
- "Create an API endpoint for posts"
- "Set up database tables for my app"

---

## Common Setup Issues

### Port 3000 Already in Use

```bash
# Kill the process using port 3000
lsof -ti:3000 | xargs kill -9

# Or use a different port
npm run dev -- -p 3001
```

### Supabase Connection Fails

- Verify `.env.local` credentials are correct
- Check Supabase project is active (not paused)
- Test with: `curl https://YOUR_PROJECT_ID.supabase.co/rest/v1/`

### MCP Servers Not Working

```bash
# Restart Claude Code
# Check .mcp.json syntax
cat .mcp.json | jq

# Reinstall MCP servers
claude mcp list
```

### TypeScript Errors

```bash
# Clear caches and rebuild
rm -rf .next node_modules/.cache
npm install
npm run type-check
```

---

## Getting Help

- **Quick Start:** See `README.md`
- **Project Guide:** See `.claude/claude.md`
- **Architecture:** See `.claude/architecture.md`
- **Development:** See `.claude/DEVELOPMENT.md`
- **MCP Setup:** See `.claude/MCP_SETUP.md`
- **PWA Guide:** See `.claude/PWA.md`
- **Theme System:** See `.claude/THEME.md`
- **Responsive Design:** See `.claude/RESPONSIVE_DESIGN.md`
- **Supabase Docs:** [supabase.com/docs](https://supabase.com/docs)
- **Next.js Docs:** [nextjs.org/docs](https://nextjs.org/docs)

---

## Checklist

Before you start coding, make sure you've:

- [ ] Cloned the template
- [ ] Updated project name in package.json
- [ ] Customized PWA manifest (public/manifest.json)
- [ ] Added app icons to public/ directory
- [ ] Updated theme colors in manifest and layout
- [ ] Installed dependencies (`npm install`)
- [ ] Created Supabase project
- [ ] Configured `.env.local` with credentials
- [ ] Tested dev server (`npm run dev`)
- [ ] Verified type checking (`npm run type-check`)
- [ ] Verified build (`npm run build`)
- [ ] Tested PWA features (install prompt, offline mode)
- [ ] Filled out openspec/project.md
- [ ] Set up git remote
- [ ] Tested MCP servers (if using Claude Code)
- [ ] Customized homepage (app/page.tsx)

---

**You're all set! Start building your app!** 🚀
