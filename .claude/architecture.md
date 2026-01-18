# {{PROJECT_NAME}} - System Architecture

> **Template Instructions:** Fill in all sections. Remove sections that don't apply to your project.

This document outlines the architectural design and technical decisions for {{PROJECT_NAME}}.

---

## System Overview

### Purpose
[What does this system do? Why does it exist?]

### Key Requirements
- **Functional:** [Core features and capabilities]
- **Non-Functional:** [Performance, scalability, security needs]
- **Constraints:** [Budget, timeline, technical limitations]

### Users
- **Primary:** [Main users and their needs]
- **Secondary:** [Other user types]

---

## High-Level Architecture

```
[Add ASCII diagram of your system]

Example:
┌──────────┐
│  Client  │
│ (Browser)│
└────┬─────┘
     │ HTTPS
     ▼
┌────────────┐     ┌──────────┐
│  Next.js   │────▶│ Supabase │
│  Frontend  │     │    DB    │
└────────────┘     └──────────┘
```

### Architecture Style
- **Pattern:** [Monolith / Jamstack / Microservices / Serverless]
- **Rationale:** [Why this approach was chosen]

---

## Data Flow

### Read Operations
```
1. User requests data
   ↓
2. Next.js Server Component
   ↓
3. Supabase Client query
   ↓
4. Database (with RLS check)
   ↓
5. Transform & return data
   ↓
6. Render component
```

### Write Operations
```
1. User submits form
   ↓
2. Client-side validation
   ↓
3. Server Action called
   ↓
4. Server-side validation (Zod)
   ↓
5. Authorization check
   ↓
6. Database write
   ↓
7. Return result
   ↓
8. UI update (optimistic or refresh)
```

---

## Component Architecture

### Frontend Structure
```
App
├── Layout (auth shell)
├── Pages
│   ├── Public pages
│   └── Protected pages (wrapped in auth)
└── Shared Components
    ├── UI primitives
    ├── Forms
    └── Feature components
```

### Component Types

**Server Components (Default)**
- Purpose: Data fetching, SEO, performance
- Examples: Page layouts, data displays, static content
- Pattern:
```typescript
export default async function ServerComponent() {
  const data = await fetchData()
  return <Display data={data} />
}
```

**Client Components (When Needed)**
- Purpose: Interactivity, hooks, browser APIs
- Examples: Forms, modals, interactive widgets
- Pattern:
```typescript
'use client'
export function ClientComponent() {
  const [state, setState] = useState()
  return <button onClick={...}>...</button>
}
```

### State Management
- **Global State:** [Tool used, what goes here]
- **Server State:** [How API data is managed]
- **Local State:** [Component-level state approach]

---

## Database Schema

### Database: [PostgreSQL via Supabase]

### Core Tables

#### Table: `users`
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255),
  avatar_url TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_users_email ON users(email);
```

**RLS Policies:**
```sql
-- Users can read own profile
CREATE POLICY "Users view own profile"
  ON users FOR SELECT
  USING (auth.uid() = id);

-- Users can update own profile
CREATE POLICY "Users update own profile"
  ON users FOR UPDATE
  USING (auth.uid() = id);
```

#### [Add more tables...]

### Relationships
```
users 1────▶ many posts
users 1────▶ many sessions
posts 1────▶ many comments
```

### Migration Strategy
- **Tool:** [Supabase Migrations / Prisma / Drizzle / Custom]
- **Process:** [How migrations are created and deployed]

---

## API Design

### API Style
- **Type:** [REST / GraphQL / tRPC / Server Actions]
- **Versioning:** [/api/v1/ or none]
- **Authentication:** [JWT / Session / API Key]

### Endpoints

```typescript
// Example REST endpoints
GET    /api/posts           # List posts
GET    /api/posts/:id       # Get post
POST   /api/posts           # Create post
PATCH  /api/posts/:id       # Update post
DELETE /api/posts/:id       # Delete post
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
    "message": "Invalid input",
    "details": { ... }
  }
}
```

### Middleware Stack
1. Request logging
2. CORS headers
3. Rate limiting
4. Authentication
5. Authorization
6. Validation
7. Error handling

---

## Security Architecture

### Authentication Flow
```
1. User submits credentials
   ↓
2. Supabase Auth validates
   ↓
3. JWT token issued
   ↓
4. Token stored (httpOnly cookie)
   ↓
5. Middleware validates on each request
```

### Authorization
- **Model:** [RBAC / ABAC / Custom]
- **Roles:** [Admin, User, Guest]
- **Implementation:** [Row Level Security + Middleware]

### Security Checklist
- [x] HTTPS enforced
- [x] CORS configured
- [x] XSS prevention (CSP headers)
- [x] CSRF protection
- [x] SQL injection prevention (parameterized queries)
- [x] Rate limiting
- [x] Input validation
- [x] Password hashing
- [x] Secrets in environment variables
- [ ] [Add your security measures]

---

## Deployment Architecture

### Environments

#### Development
- **Hosting:** Local (localhost:3000)
- **Database:** [Local Supabase / Cloud preview]
- **Purpose:** Development and testing

#### Staging
- **Hosting:** [Vercel Preview / Staging environment]
- **Database:** Staging Supabase project
- **Purpose:** Pre-production testing

#### Production
- **Hosting:** [Vercel / Cloudflare Pages]
- **Database:** Production Supabase project
- **CDN:** [Vercel Edge / Cloudflare]
- **Region:** [us-east-1 / Global]

### Deployment Pipeline
```
Code Push
  ↓
GitHub Actions
  ↓
Run Tests
  ↓
Type Check
  ↓
Build
  ↓
Deploy to Preview (automatic)
  ↓
Manual Approval
  ↓
Deploy to Production
  ↓
Health Checks
```

### Monitoring
- **Application:** [Sentry for errors]
- **Performance:** [Vercel Analytics]
- **Uptime:** [Uptime Robot / Better Uptime]
- **Logs:** [Vercel Logs / CloudWatch]

---

## Design Decisions

### [Decision 1]: Use TypeScript
- **Date:** {{DATE}}
- **Status:** Accepted
- **Context:** Need type safety and better DX
- **Decision:** Use TypeScript in strict mode
- **Consequences:**
  - ✅ Catch errors at compile time
  - ✅ Better IDE support
  - ❌ Slightly more verbose
- **Alternatives:** JavaScript with JSDoc

### [Decision 2]: Use Server Components
- **Date:** {{DATE}}
- **Status:** Accepted
- **Context:** Need better performance and SEO
- **Decision:** Default to Server Components
- **Consequences:**
  - ✅ Better performance
  - ✅ Less client JavaScript
  - ✅ Better SEO
  - ❌ Learning curve
- **Alternatives:** Client-only app with CSR

### [Add your decisions...]

---

## Scalability Considerations

### Current Capacity
- **Users:** [Current max concurrent users]
- **Requests:** [Requests per second]
- **Database:** [Current size and limits]

### Scaling Strategy

#### Frontend Scaling
- **Strategy:** [CDN + Edge functions]
- **Limits:** [Effectively unlimited on Vercel]

#### Database Scaling
- **Strategy:** [Connection pooling, read replicas]
- **Limits:** [Supabase plan limits]

#### Caching Strategy
```
L1: Browser Cache
  ↓
L2: CDN Cache (Vercel Edge)
  ↓
L3: Database (Supabase has built-in caching)
```

### Performance Targets
- **Page Load:** < 2s (initial)
- **API Response:** < 200ms (p95)
- **Database Query:** < 50ms (p95)
- **Uptime:** 99.9%

---

## Future Considerations

### Planned Improvements
- [ ] [Feature or optimization planned]
- [ ] [Architecture change needed]

### Technical Debt
- [ ] [Known issue to address]
- [ ] [Refactoring needed]

### Migration Path
[If planning major changes, document migration strategy]

---

## Diagrams

### Entity Relationship Diagram
```
[Add ER diagram here]

Example:
users ──< sessions
users ──< posts
posts ──< comments
```

### Authentication Flow
```
[Add detailed auth flow diagram]
```

---

## Appendix

### Glossary
- **RLS:** Row Level Security (Supabase/Postgres feature)
- **SSR:** Server-Side Rendering
- **ISR:** Incremental Static Regeneration
- **[Add terms specific to your project]**

### References
- [Link to related docs]
- [Link to external resources]
- [Link to RFCs]

---

**Version:** 1.0
**Last Updated:** {{DATE}}
**Maintained By:** {{MAINTAINER}}
**Review Schedule:** Quarterly or when major changes occur
