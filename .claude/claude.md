# {{PROJECT_NAME}} - Project Guide

> **Template Instructions:** Replace {{PROJECT_NAME}} and fill in all template sections marked with {{}} or [brackets]

This file provides Claude (and developers) with essential context about your project.

---

## Project Overview

**Name:** {{PROJECT_NAME}}
**Type:** [Web App / API / Mobile App / CLI Tool / Library]
**Description:** [One paragraph describing what this project does and why it exists]
**Status:** [Planning / In Development / Beta / Production]
**Repository:** [GitHub URL]

### Quick Context
- **What it does:** [Core functionality in one sentence]
- **Who uses it:** [Target audience]
- **Key differentiator:** [What makes this unique]

---

## Tech Stack

### Frontend
- **Framework:** Next.js 15 (App Router, Server Components)
- **Language:** TypeScript (Strict mode)
- **Styling:** Tailwind CSS
- **UI Components:** [shadcn/ui / Radix UI / Custom / None]
- **State Management:** [Zustand / Redux / Context / URL State / None]

### Backend
- **Database:** Supabase (PostgreSQL)
- **ORM:** [Prisma / Drizzle / Supabase Client / Raw SQL]
- **API Style:** [REST / GraphQL / tRPC / Server Actions]
- **Authentication:** [Supabase Auth / NextAuth / Clerk / Custom]
- **Validation:** [Zod / Yup / Joi]

### Infrastructure
- **Hosting:** [Vercel / Cloudflare / AWS / Self-hosted]
- **CDN:** [Vercel Edge / Cloudflare / CloudFront]
- **Monitoring:** [Sentry / LogRocket / Vercel Analytics / None]
- **Analytics:** [Vercel Analytics / Plausible / Google Analytics / None]

### Development Tools
- **Package Manager:** [npm / pnpm / yarn / bun]
- **Linting:** ESLint
- **Formatting:** [Prettier / Built-in]
- **Testing:** [Vitest / Jest / Playwright / None]
- **CI/CD:** [GitHub Actions / Vercel / GitLab CI / None]

---

## Project Structure

```
{{PROJECT_NAME}}/
├── app/                      # Next.js App Router
│   ├── (auth)/              # Auth route group (login, signup)
│   ├── (dashboard)/         # Protected dashboard routes
│   ├── api/                 # API routes
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Homepage
│   └── globals.css          # Global styles
├── components/               # React components
│   ├── ui/                  # Reusable UI components
│   ├── forms/               # Form components
│   └── [feature]/           # Feature-specific components
├── lib/                      # Utilities and helpers
│   ├── supabase/            # Supabase clients
│   ├── utils.ts             # Utility functions
│   └── [feature].ts         # Feature-specific utilities
├── types/                    # TypeScript type definitions
│   ├── index.ts             # Common types
│   └── database.ts          # Database types
├── public/                   # Static assets
├── .claude/                  # Claude Code configuration
└── openspec/                 # Spec-driven development (optional)
```

**Important Directories:**
- `app/` - All routes and pages
- `components/ui/` - Reusable UI building blocks
- `lib/supabase/` - Database connection utilities
- `types/` - TypeScript interfaces and types

---

## Code Conventions

### File Naming
- **Components:** `PascalCase.tsx` (e.g., `UserProfile.tsx`)
- **Utilities:** `kebab-case.ts` (e.g., `format-date.ts`)
- **Types:** `kebab-case.ts` or `PascalCase.types.ts`
- **Tests:** `*.test.ts` or `*.spec.ts`

### Code Style
```typescript
// ✅ DO: Use explicit types
export function getUser(id: string): Promise<User> { }

// ✅ DO: Use const for immutable values
const MAX_RETRIES = 3

// ✅ DO: Destructure props
export function Button({ label, onClick }: ButtonProps) { }

// ✅ DO: Use async/await over promises
const data = await fetchData()

// ❌ DON'T: Use 'any'
function process(data: any) { }

// ❌ DON'T: Use 'var'
var count = 0
```

### Component Patterns
```typescript
// Server Component (default)
export default async function Page() {
  const data = await fetchData()
  return <div>{data}</div>
}

// Client Component (when needed)
'use client'
export function Interactive() {
  const [state, setState] = useState()
  return <button onClick={() => setState(...)}>Click</button>
}

// Component structure
export function Component({ prop }: Props) {
  // 1. Hooks
  const router = useRouter()

  // 2. State
  const [state, setState] = useState()

  // 3. Effects
  useEffect(() => { }, [])

  // 4. Handlers
  const handleClick = () => { }

  // 5. Early returns
  if (loading) return <Spinner />

  // 6. Render
  return <div>...</div>
}
```

### Import Order
```typescript
// 1. External imports
import React from 'react'
import { useState } from 'react'

// 2. Internal imports
import { Button } from '@/components/ui/button'
import { api } from '@/lib/api'

// 3. Types
import type { User } from '@/types'

// 4. Styles (if applicable)
import styles from './styles.module.css'
```

---

## Critical Rules

### Security
- [ ] **Never** commit secrets (API keys, passwords, tokens)
- [ ] **Always** validate user input (use Zod schemas)
- [ ] **Always** use environment variables for configuration
- [ ] **Always** implement RLS policies on Supabase tables
- [ ] **Never** log sensitive data (passwords, tokens, PII)

### Data Handling
- [ ] Validate all external inputs
- [ ] Use TypeScript strict mode (no `any`)
- [ ] Handle async errors with try/catch
- [ ] Implement proper null/undefined checks

### Performance
- [ ] Use Server Components when possible
- [ ] Lazy load heavy components
- [ ] Optimize images (use Next.js Image component)
- [ ] Minimize client-side JavaScript

---

## Development Workflow

### Starting Work
```bash
# 1. Pull latest
git pull origin main

# 2. Create branch
git checkout -b feature/your-feature

# 3. Make changes

# 4. Test
npm run test
npm run type-check

# 5. Commit
git commit -m "feat: add your feature"

# 6. Push
git push origin feature/your-feature
```

### Commit Convention
Follow [Conventional Commits](https://www.conventionalcommits.org/):
- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation
- `refactor:` Code refactoring
- `test:` Tests
- `chore:` Maintenance

**Examples:**
```bash
feat(auth): add password reset
fix(api): handle null values
docs: update setup guide
```

---

## Database Schema

### Key Tables

#### users
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

#### [Add your tables here]

### RLS Policies
```sql
-- Example: Users can only read their own data
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = user_id);
```

---

## API Design

### Endpoint Pattern
```
GET    /api/resource          # List all
GET    /api/resource/:id      # Get one
POST   /api/resource          # Create
PATCH  /api/resource/:id      # Update
DELETE /api/resource/:id      # Delete
```

### Response Format
```typescript
// Success
{
  "success": true,
  "data": { ... }
}

// Error
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "User-friendly message"
  }
}
```

---

## Authentication Flow

[Describe your auth flow here]

**Example:**
1. User submits credentials
2. Server validates with Supabase Auth
3. JWT token returned
4. Token stored in httpOnly cookie
5. Middleware validates on protected routes

---

## Environment Variables

Required variables in `.env.local`:
```bash
# Application
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=xxx
SUPABASE_SERVICE_ROLE_KEY=xxx

# [Add your variables]
```

---

## Common Tasks

### Adding a New Feature
1. Create branch: `git checkout -b feature/name`
2. Add files in appropriate directories
3. Write tests
4. Update documentation
5. Create PR

### Adding a New Component
1. Create in `components/[category]/ComponentName.tsx`
2. Export from `components/[category]/index.ts`
3. Add to Storybook (if using)
4. Write tests in `ComponentName.test.tsx`

### Adding a Database Table
1. Create migration: [Your migration command]
2. Add RLS policies
3. Generate types: [Your command]
4. Update `types/database.ts`

---

## Important Patterns

### Error Handling
```typescript
try {
  const result = await riskyOperation()
  return { success: true, data: result }
} catch (error) {
  console.error('Operation failed:', error)
  return { success: false, error: 'User-friendly message' }
}
```

### Data Fetching (Server Component)
```typescript
export default async function Page() {
  const supabase = await createClient()
  const { data, error } = await supabase.from('table').select()

  if (error) return <ErrorState error={error} />
  return <DataDisplay data={data} />
}
```

### Form Handling
```typescript
'use server'
export async function submitForm(formData: FormData) {
  const validated = schema.parse({
    field: formData.get('field')
  })

  // Process validated data
  return { success: true }
}
```

---

## Testing Strategy

### What to Test
- [ ] Critical business logic
- [ ] API endpoints
- [ ] Form validation
- [ ] Error handling
- [ ] User flows (E2E)

### Testing Commands
```bash
npm run test              # Run all tests
npm run test:watch        # Watch mode
npm run test:coverage     # With coverage
npm run test:e2e          # E2E tests
```

---

## Deployment

### Production Checklist
- [ ] All environment variables set
- [ ] Database migrations run
- [ ] RLS policies enabled
- [ ] Error tracking configured
- [ ] Analytics configured
- [ ] Performance monitoring enabled

### Deploy Command
```bash
# Vercel
vercel --prod

# Or via git push (if configured)
git push origin main
```

---

## Known Issues & Gotchas

[Document any quirks, limitations, or known issues]

**Example:**
- Database connection pooling max is 10 on free tier
- Rate limit: 100 requests/minute on API
- Image uploads limited to 5MB

---

## Resources

### Documentation
- [Next.js Docs](https://nextjs.org/docs)
- [Supabase Docs](https://supabase.com/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Project-specific docs](#)

### Team Resources
- **Design:** [Figma link]
- **Project Board:** [GitHub Projects / Jira]
- **API Docs:** [Swagger / Postman]

---

## Notes for Claude

When working on this project:
1. **Always** check existing patterns before suggesting new ones
2. **Prefer** existing utilities over creating duplicates
3. **Follow** the file structure strictly
4. **Ask** if uncertain about architectural decisions
5. **Test** changes match patterns in similar files
6. **Document** complex logic with inline comments

---

**Last Updated:** {{DATE}}
**Version:** {{VERSION}}
**Maintained By:** {{MAINTAINER}}
