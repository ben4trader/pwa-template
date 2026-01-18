# Changelog

All notable changes to this template will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.0.0] - 2026-01-18

### Added - PWA Support

#### Core PWA Features
- **Service Worker** with Workbox for advanced caching strategies
- **Web App Manifest** (`public/manifest.json`) with customizable metadata
- **Offline Support** with beautiful fallback page (`public/offline.html`)
- **Install Prompt Component** (`components/InstallPrompt.tsx`) for user-friendly installation
- **PWA Configuration** in `next.config.ts` with comprehensive caching rules

#### Caching Strategies
- **CacheFirst** for fonts and static assets
- **NetworkFirst** for API routes and dynamic content
- **StaleWhileRevalidate** for images, CSS, and JS files
- Automatic cache management with expiration policies

#### Components
- `InstallPrompt.tsx` - Dismissible PWA install prompt with localStorage persistence
- Detects if app is already installed
- Beautiful UI with gradient styling
- Mobile-responsive design

#### Configuration Files
- `public/manifest.json` - Web app manifest with template placeholders
- `public/offline.html` - Offline fallback page with connection detection
- `public/ICONS.md` - Guide for generating and adding app icons
- `.gitignore` - Updated to ignore generated service worker files

#### Documentation
- **PWA.md** - Comprehensive PWA guide covering:
  - Configuration and customization
  - Icon generation and requirements
  - Caching strategies
  - Testing and troubleshooting
  - Deployment considerations
  - Advanced features (push notifications, background sync)
- **SETUP.md** - Updated with PWA setup steps
- **README.md** - Updated with PWA features and documentation links

#### Scripts
- `scripts/setup-pwa.sh` - Interactive setup script for customizing PWA settings

#### Dependencies
- Added `next-pwa@^5.6.0` for PWA support

#### Metadata Updates
- Updated `app/layout.tsx` with PWA metadata:
  - Web app manifest link
  - Apple web app configuration
  - Theme color and viewport settings
  - App icons for iOS
- Updated page title to reflect PWA capabilities

### Changed

#### Documentation
- Renamed template from "Next.js + Supabase Template" to "Next.js + Supabase PWA Template"
- Updated all references to include PWA features
- Reorganized SETUP.md with PWA configuration as Step 2
- Added PWA testing to setup checklist

#### Homepage
- Updated hero section to highlight PWA capabilities
- Added PWA features card to features grid
- Updated descriptions to mention offline support

#### Package
- Updated package name to `nextjs-supabase-pwa-template`
- Updated description to include PWA

### Technical Details

#### Service Worker Configuration
```typescript
withPWA({
  dest: "public",
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === "development",
  runtimeCaching: [/* 12 caching strategies */]
})
```

#### Manifest Configuration
- Customizable app name, short name, and description
- Theme and background colors
- Multiple icon sizes (192x192, 256x256, 384x384, 512x512)
- Standalone display mode
- App shortcuts support
- Screenshots support

#### Offline Capabilities
- Beautiful offline fallback page with:
  - Connection status detection
  - Automatic retry functionality
  - Responsive design
  - Visual feedback
  - Periodic connection checks

---

## [0.1.0] - Initial Template

### Included
- Next.js 15 with App Router
- React 19
- Supabase integration (client, server, middleware)
- TypeScript with strict mode
- Tailwind CSS
- UI Components (Button, Card)
- Utility functions
- MCP server configuration
- OpenSpec integration
- Comprehensive documentation

---

## Future Enhancements

### Planned Features
- [ ] Push notification support
- [ ] Background sync capability
- [ ] App shortcuts in manifest
- [ ] Share target API
- [ ] Periodic background sync
- [ ] Badge API support
- [ ] File handling API

### Under Consideration
- [ ] Workbox plugins for advanced caching
- [ ] IndexedDB for offline data storage
- [ ] Web Share API integration
- [ ] Media session API
- [ ] Screen wake lock API

---

## Migration Guide

### From Non-PWA Version

If you're upgrading from a previous version without PWA support:

1. **Install Dependencies**
   ```bash
   npm install next-pwa@^5.6.0 --save-dev
   ```

2. **Update Configuration**
   - Replace `next.config.ts` with PWA configuration
   - Update `app/layout.tsx` with PWA metadata

3. **Add PWA Files**
   - Create `public/manifest.json`
   - Create `public/offline.html`
   - Add app icons to `public/`

4. **Update .gitignore**
   - Add service worker files to ignore list

5. **Add Components**
   - Copy `components/InstallPrompt.tsx`

6. **Test**
   - Build: `npm run build`
   - Test: `npm start`
   - Verify PWA features work

---

## Breaking Changes

### None

This release is fully backward compatible. PWA features are additive and don't break existing functionality.

---

## Notes

- PWA features only work in production mode (`npm run build && npm start`)
- HTTPS is required for PWA features (except localhost)
- Service worker is disabled in development mode for better DX
- Icons must be added manually (see `public/ICONS.md`)

---

**Template Version:** 1.0.0  
**Last Updated:** 2026-01-18  
**Maintained By:** Template Contributors
