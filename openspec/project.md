# Project Context

> **Template Note:** Fill out this file with your project-specific information. This helps AI assistants understand your project's unique requirements and conventions.

## Purpose

**What does this project do?**
[Describe your project's main purpose and goals]

**Who is it for?**
[Define your target users/audience]

**What problem does it solve?**
[Explain the core problem this project addresses]

---

## Tech Stack

### Core Technologies
- **Framework:** Next.js 15 (App Router, Server Components)
- **Database:** Supabase (PostgreSQL with real-time subscriptions)
- **Authentication:** Supabase Auth
- **Styling:** Tailwind CSS
- **Language:** TypeScript (strict mode)

### Key Dependencies
- React 19
- Supabase JS Client
- Tailwind CSS
- [Add other important dependencies]

### Infrastructure
- **Hosting:** [e.g., Vercel, Netlify, etc.]
- **Database:** [Supabase project details]
- **CDN:** [If applicable]
- **Analytics:** [If applicable]

---

## Project Conventions

### Code Style

**TypeScript:**
- Strict mode enabled - no `any` types
- Explicit return types on exported functions
- Use type inference for internal variables
- Prefer interfaces over types for objects

**React/Next.js:**
- Server Components by default
- `'use client'` only when necessary (hooks, browser APIs, event handlers)
- Server Actions for data mutations
- Colocate components with their routes when possible

**Naming Conventions:**
- Files: `kebab-case.tsx` or `PascalCase.tsx` for components
- Components: `PascalCase`
- Functions/variables: `camelCase`
- Constants: `SCREAMING_SNAKE_CASE`
- Types/Interfaces: `PascalCase`

**File Organization:**
```
components/
  ├── ui/           # Reusable UI components
  ├── forms/        # Form components
  └── [feature]/    # Feature-specific components

lib/
  ├── supabase/     # Supabase utilities
  ├── utils.ts      # General utilities
  └── [feature].ts  # Feature-specific utilities
```

### Architecture Patterns

**Data Fetching:**
- Use Server Components for data fetching when possible
- Use React Server Actions for mutations
- Client-side fetching only when necessary (real-time updates, etc.)

**State Management:**
- URL state for shareable/bookmarkable state
- React state for temporary UI state
- [Add if using: Zustand, Redux, etc.]

**Authentication:**
- Supabase Auth with Row Level Security (RLS)
- Middleware for protected routes
- Session refresh handled automatically

**Error Handling:**
- Try/catch in Server Actions
- Error boundaries for Client Components
- User-friendly error messages
- [Add logging strategy if applicable]

### Testing Strategy

> **Template Note:** Update with your testing approach

**Unit Tests:**
- Test utility functions
- Test complex business logic
- [Testing framework: Jest, Vitest, etc.]

**Integration Tests:**
- Test API routes
- Test Server Actions
- Test database operations

**E2E Tests:**
- Critical user flows
- [Framework: Playwright, Cypress, etc.]

**Coverage Goals:**
- [Define coverage targets if applicable]

### Git Workflow

**Branch Naming:**
- `feature/` - New features
- `fix/` - Bug fixes
- `refactor/` - Code refactoring
- `docs/` - Documentation
- `chore/` - Maintenance tasks

**Commit Messages:**
- Follow [Conventional Commits](https://www.conventionalcommits.org/)
- Format: `type(scope): description`
- Examples:
  - `feat(auth): add password reset`
  - `fix(api): handle null values`
  - `docs: update setup guide`

**Pull Requests:**
- One feature/fix per PR
- Link to related issues
- Require code review
- Pass all CI checks

---

## Domain Context

> **Template Note:** Add domain-specific knowledge that AI assistants need

**Business Logic:**
[Explain key business rules and workflows]

**User Roles:**
[Define different user types and their permissions]

**Data Model:**
[Describe main entities and their relationships]

**Key Features:**
1. [Feature 1]
2. [Feature 2]
3. [Feature 3]

---

## Important Constraints

### Technical Constraints
- [e.g., "Must support mobile devices"]
- [e.g., "Must work offline"]
- [e.g., "Maximum response time: 200ms"]

### Business Constraints
- [e.g., "GDPR compliance required"]
- [e.g., "SOC 2 compliance"]
- [e.g., "Must support 10,000 concurrent users"]

### Regulatory Constraints
- [e.g., "HIPAA compliance for health data"]
- [e.g., "PCI DSS for payment data"]

---

## External Dependencies

### APIs & Services
- **Supabase:** Database, Auth, Storage
- [Add other services: Stripe, SendGrid, etc.]

### Third-Party Integrations
- [List integrations and their purposes]

### Required Credentials
- See `.env.example` for all required environment variables
- [List where to obtain credentials]

---

## Development Guidelines

### Performance
- Optimize images (use Next.js Image component)
- Lazy load components when appropriate
- Monitor Core Web Vitals
- [Add specific performance targets]

### Security
- All database tables must have RLS policies
- Validate all user input
- Sanitize data before display
- Use environment variables for secrets
- [Add specific security requirements]

### Accessibility
- Follow WCAG 2.1 Level AA standards
- Use semantic HTML
- Proper ARIA labels
- Keyboard navigation support
- [Add specific a11y requirements]

### SEO
- Proper meta tags on all pages
- Semantic HTML structure
- Dynamic sitemap generation
- [Add specific SEO requirements]

---

## Useful Resources

**Documentation:**
- [Link to project wiki/docs]
- [Link to API documentation]
- [Link to design system]

**Design Assets:**
- [Link to Figma/design files]
- [Link to brand guidelines]

**Project Management:**
- [Link to project board]
- [Link to roadmap]

---

**Last Updated:** [Date]
**Maintained By:** [Team/Person]
