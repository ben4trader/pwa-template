# {{PROJECT_NAME}} - Development Guide

> **Template Instructions:** Customize all commands and workflows for your project

Complete guide for developers working on {{PROJECT_NAME}}.

---

## Prerequisites

### Required
- **Node.js:** 20+ (LTS)
  ```bash
  node --version  # Should be v20.x.x or higher
  ```

- **Package Manager:** npm/pnpm/yarn/bun
  ```bash
  npm --version  # Or pnpm, yarn, bun
  ```

- **Git:** 2.30+
  ```bash
  git --version
  ```

### Recommended
- **VS Code** with extensions:
  - ESLint
  - Prettier
  - Tailwind CSS IntelliSense
  - [Add your recommended extensions]

- **Claude Code CLI** (for AI-assisted development)
  ```bash
  claude --version
  ```

---

## Getting Started

### 1. Clone & Install

```bash
# Clone repository
git clone {{REPO_URL}}
cd {{PROJECT_NAME}}

# Install dependencies
npm install
```

### 2. Environment Setup

```bash
# Copy environment template
cp .env.example .env.local
```

**Required variables:**
```bash
# Application
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development

# Supabase (get from https://supabase.com/dashboard)
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=xxx
SUPABASE_SERVICE_ROLE_KEY=xxx  # SECRET - never commit!

# [Add your variables]
```

**Where to get credentials:**
1. Supabase: Dashboard → Project Settings → API
2. [Other services and where to find their keys]

### 3. Database Setup

```bash
# Option 1: Use cloud Supabase (recommended for quick start)
# Just add .env.local credentials and you're ready

# Option 2: Run local Supabase (for offline dev)
npx supabase init
npx supabase start
npx supabase db reset  # Creates schema from migrations
```

### 4. Start Development Server

```bash
npm run dev
```

Visit: **http://localhost:3000**

You should see: [Describe what the homepage looks like]

---

## Development Workflow

### Daily Workflow

```bash
# Morning: Start fresh
git checkout main
git pull origin main
npm install  # If package.json changed

# Start work
git checkout -b feature/your-feature-name
npm run dev

# During development
npm run lint      # Check code style
npm run type-check # Check TypeScript

# Before commit
npm run test      # Run tests
git add .
git commit -m "feat: your change"

# Push when ready
git push origin feature/your-feature-name
```

### Branch Naming Convention

```
feature/short-description    # New features
fix/bug-description         # Bug fixes
refactor/what-refactored    # Code refactoring
docs/what-updated           # Documentation
chore/task-description      # Maintenance
```

**Examples:**
- `feature/user-authentication`
- `fix/broken-image-upload`
- `refactor/api-client`
- `docs/setup-guide`

### Commit Messages

Follow [Conventional Commits](https://www.conventionalcommits.org/):

**Format:**
```
<type>(<scope>): <description>

[optional body]

[optional footer]
```

**Types:**
- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation only
- `style:` Formatting, missing semicolons, etc.
- `refactor:` Code restructuring
- `test:` Adding tests
- `chore:` Maintenance (dependencies, configs)
- `perf:` Performance improvements

**Examples:**
```bash
git commit -m "feat(auth): add password reset flow"
git commit -m "fix(api): handle timeout errors properly"
git commit -m "docs: update installation instructions"
git commit -m "test(components): add Button unit tests"
git commit -m "chore(deps): upgrade Next.js to 15.1.0"
```

**Scopes:** (optional, use when helpful)
- `auth` - Authentication
- `api` - API endpoints
- `ui` - UI components
- `db` - Database
- [Add your project's scopes]

---

## Code Standards

### File Organization

```typescript
// Component file structure
// components/UserProfile.tsx

// 1. Imports - External first
import { useState, useEffect } from 'react'

// 2. Imports - Internal
import { Button } from '@/components/ui/button'
import { api } from '@/lib/api'

// 3. Types
interface Props {
  userId: string
}

// 4. Component
export function UserProfile({ userId }: Props) {
  // 1. Hooks
  const router = useRouter()

  // 2. State
  const [user, setUser] = useState<User | null>(null)

  // 3. Effects
  useEffect(() => {
    fetchUser()
  }, [userId])

  // 4. Handlers
  const handleUpdate = async () => {
    // ...
  }

  // 5. Early returns
  if (!user) return <Spinner />

  // 6. Render
  return <div>{/* ... */}</div>
}
```

### Naming Conventions

```typescript
// ✅ DO
const MAX_RETRIES = 3                    // Constants: UPPER_SNAKE_CASE
function getUserById(id: string) {}      // Functions: camelCase
export function UserProfile() {}         // Components: PascalCase
interface User {}                        // Types: PascalCase
type UserRole = 'admin' | 'user'        // Types: PascalCase

// ❌ DON'T
const maxRetries = 3                     // Use UPPER_SNAKE_CASE
function GetUserById() {}                // Use camelCase
export function userProfile() {}         // Use PascalCase
```

### TypeScript Rules

```typescript
// ✅ DO: Explicit types on exports
export function getUser(id: string): Promise<User> {}

// ✅ DO: Infer types when obvious
const count = 5  // Type is inferred as number

// ✅ DO: Use const for immutables
const API_URL = 'https://api.example.com'

// ❌ DON'T: Use 'any'
function process(data: any) {}  // Bad!

// ❌ DON'T: Use 'var'
var count = 0  // Use const or let

// ✅ DO: Use unknown for truly unknown types
function parse(data: unknown) {
  if (typeof data === 'string') {
    // Now TypeScript knows it's a string
  }
}
```

### React Patterns

```typescript
// Server Component (default - no 'use client')
export default async function Page() {
  const data = await fetchData()  // Async is fine!
  return <Display data={data} />
}

// Client Component (only when needed)
'use client'
export function InteractiveForm() {
  const [value, setValue] = useState('')
  return <input value={value} onChange={e => setValue(e.target.value)} />
}

// When to use Client Components:
// - useState, useEffect, useContext
// - Event handlers (onClick, onChange)
// - Browser APIs (window, localStorage)
// - Third-party libraries that use hooks
```

---

## Testing

### Running Tests

```bash
# Run all tests
npm run test

# Watch mode (re-runs on changes)
npm run test:watch

# Coverage report
npm run test:coverage

# Specific test file
npm run test path/to/test.spec.ts

# E2E tests
npm run test:e2e
```

### Writing Tests

#### Unit Test Example
```typescript
// lib/utils.test.ts
import { describe, it, expect } from 'vitest'
import { formatDate } from './utils'

describe('formatDate', () => {
  it('formats date correctly', () => {
    const date = new Date('2024-01-15')
    expect(formatDate(date)).toBe('Jan 15, 2024')
  })

  it('handles invalid date', () => {
    expect(formatDate(new Date('invalid'))).toBe('Invalid Date')
  })
})
```

#### Component Test Example
```typescript
// components/Button.test.tsx
import { render, screen, fireEvent } from '@testing-library/react'
import { Button } from './Button'

describe('Button', () => {
  it('renders with correct text', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByText('Click me')).toBeInTheDocument()
  })

  it('calls onClick when clicked', () => {
    const handleClick = vi.fn()
    render(<Button onClick={handleClick}>Click</Button>)

    fireEvent.click(screen.getByText('Click'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })
})
```

---

## Debugging

### Browser DevTools
- **React DevTools:** Inspect component tree
- **Network Tab:** Debug API calls
- **Console:** Check for errors and warnings

### VS Code Debugging

`.vscode/launch.json`:
```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Next.js: debug server-side",
      "type": "node-terminal",
      "request": "launch",
      "command": "npm run dev"
    },
    {
      "name": "Next.js: debug client-side",
      "type": "chrome",
      "request": "launch",
      "url": "http://localhost:3000"
    }
  ]
}
```

### Logging Best Practices

```typescript
// Development only
if (process.env.NODE_ENV === 'development') {
  console.log('Debug:', data)
}

// Production logging
import { logger } from '@/lib/logger'
logger.info('User action', { userId, action })
logger.error('Operation failed', { error, context })
```

---

## Common Tasks

### Add a New Page

1. Create file in `app/`:
   ```typescript
   // app/about/page.tsx
   export default function AboutPage() {
     return <div>About</div>
   }
   ```

2. Access at: `http://localhost:3000/about`

### Add a New Component

1. Create in `components/`:
   ```typescript
   // components/ui/Alert.tsx
   export function Alert({ message }: { message: string }) {
     return <div className="alert">{message}</div>
   }
   ```

2. Export from index (optional):
   ```typescript
   // components/ui/index.ts
   export { Alert } from './Alert'
   export { Button } from './Button'
   ```

3. Use it:
   ```typescript
   import { Alert } from '@/components/ui/Alert'
   ```

### Add a Database Table

1. Create migration:
   ```sql
   -- supabase/migrations/YYYYMMDD_create_posts.sql
   CREATE TABLE posts (
     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
     user_id UUID REFERENCES users(id),
     title TEXT NOT NULL,
     content TEXT,
     created_at TIMESTAMP DEFAULT NOW()
   );

   -- Enable RLS
   ALTER TABLE posts ENABLE ROW LEVEL SECURITY;

   -- Add policies
   CREATE POLICY "Users can view own posts"
     ON posts FOR SELECT
     USING (auth.uid() = user_id);
   ```

2. Run migration:
   ```bash
   npx supabase db push
   ```

3. Generate types:
   ```bash
   npx supabase gen types typescript --local > types/database.ts
   ```

### Add an API Route

```typescript
// app/api/posts/route.ts
import { createClient } from '@/lib/supabase/server'

export async function GET() {
  const supabase = await createClient()
  const { data, error } = await supabase.from('posts').select()

  if (error) {
    return Response.json({ error: error.message }, { status: 500 })
  }

  return Response.json({ data })
}

export async function POST(request: Request) {
  const body = await request.json()
  const supabase = await createClient()

  const { data, error } = await supabase.from('posts').insert(body)

  if (error) {
    return Response.json({ error: error.message }, { status: 400 })
  }

  return Response.json({ data }, { status: 201 })
}
```

Access at: `http://localhost:3000/api/posts`

---

## Troubleshooting

### Port Already in Use
```bash
# Find process on port 3000
lsof -i :3000

# Kill it
kill -9 <PID>

# Or use different port
PORT=3001 npm run dev
```

### Module Not Found
```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
```

### TypeScript Errors
```bash
# Restart TS server in VS Code
# Cmd+Shift+P → "TypeScript: Restart TS Server"

# Check for errors
npm run type-check
```

### Supabase Connection Issues
```bash
# Check .env.local has correct values
cat .env.local | grep SUPABASE

# Test connection
npx supabase status  # If using local
```

### Build Failures
```bash
# Clear all caches
rm -rf .next node_modules/.cache dist

# Rebuild
npm run build
```

---

## Performance Optimization

### Check Bundle Size
```bash
npm run build
npm run analyze  # If configured
```

### Optimize Images
```typescript
// Use Next.js Image component
import Image from 'next/image'

<Image
  src="/photo.jpg"
  alt="Description"
  width={800}
  height={600}
  placeholder="blur"
/>
```

### Lazy Load Components
```typescript
import dynamic from 'next/dynamic'

const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <Spinner />
})
```

---

## Useful Commands

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Check TypeScript

# Testing
npm run test         # Run tests
npm run test:watch   # Watch mode
npm run test:e2e     # E2E tests

# Database (Supabase)
npx supabase init    # Initialize Supabase
npx supabase start   # Start local Supabase
npx supabase db reset # Reset database
npx supabase status  # Check status

# Git
git status          # Check status
git log --oneline   # View history
git branch          # List branches
```

---

## Resources

### Documentation
- Project README: `../README.md`
- Architecture: `./architecture.md`
- Project Guide: `./claude.md`

### External
- [Next.js Docs](https://nextjs.org/docs)
- [Supabase Docs](https://supabase.com/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)

---

**Last Updated:** {{DATE}}
**Maintained By:** {{MAINTAINER}}

**Need Help?** Create a GitHub issue or ask in [team chat]!
