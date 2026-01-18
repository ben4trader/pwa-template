# Progressive Web App (PWA) Guide

Complete guide to the PWA features in this template.

---

## What is a PWA?

A Progressive Web App (PWA) is a web application that uses modern web capabilities to deliver an app-like experience to users. PWAs are:

- **Installable** - Users can add them to their home screen
- **Offline-capable** - Work without an internet connection
- **Fast** - Load instantly with smart caching
- **Engaging** - Feel like native apps
- **Discoverable** - Can be found through search engines

---

## Features Included

### ✅ Service Worker
- Automatic caching of static assets
- Offline fallback page
- Smart cache strategies (CacheFirst, NetworkFirst, StaleWhileRevalidate)
- Workbox for advanced caching

### ✅ Web App Manifest
- Customizable app name and description
- Theme colors and background colors
- App icons (multiple sizes)
- Display mode (standalone)
- Shortcuts and screenshots support

### ✅ Install Prompt
- Custom install prompt component
- Dismissible with localStorage persistence
- Automatic detection of installation state

### ✅ Offline Support
- Beautiful offline fallback page
- Connection status detection
- Automatic retry when back online

---

## Configuration

### Manifest Configuration

Edit `public/manifest.json`:

```json
{
  "name": "{{APP_NAME}}",
  "short_name": "{{SHORT_NAME}}",
  "description": "{{APP_DESCRIPTION}}",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#000000",
  "icons": [...]
}
```

**Key Fields:**
- `name` - Full app name (appears during install)
- `short_name` - Short name (appears on home screen)
- `description` - App description
- `start_url` - URL to open when app launches
- `display` - Display mode (`standalone`, `fullscreen`, `minimal-ui`, `browser`)
- `background_color` - Splash screen background
- `theme_color` - Browser UI color

### Service Worker Configuration

Edit `next.config.ts` to customize caching strategies:

```typescript
export default withPWA({
  dest: "public",
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === "development",
  runtimeCaching: [
    // Add custom caching rules here
  ],
})(nextConfig);
```

**Caching Strategies:**

1. **CacheFirst** - Serve from cache, fallback to network
   - Best for: Static assets, fonts, images
   - Fast but may serve stale content

2. **NetworkFirst** - Try network first, fallback to cache
   - Best for: API calls, dynamic content
   - Fresh content but slower when offline

3. **StaleWhileRevalidate** - Serve from cache, update in background
   - Best for: Images, CSS, JS files
   - Balance between speed and freshness

### Theme Colors

Update theme colors in multiple places:

**1. Manifest (`public/manifest.json`):**
```json
{
  "theme_color": "#000000",
  "background_color": "#ffffff"
}
```

**2. Layout (`app/layout.tsx`):**
```tsx
export const viewport: Viewport = {
  themeColor: "#000000",
};
```

**3. Tailwind Config (optional):**
```typescript
theme: {
  extend: {
    colors: {
      primary: "#000000",
    },
  },
},
```

---

## App Icons

### Required Sizes

Place these files in the `public/` directory:

| File | Size | Purpose |
|------|------|---------|
| `icon-192x192.png` | 192×192 | Standard icon |
| `icon-256x256.png` | 256×256 | Medium icon |
| `icon-384x384.png` | 384×384 | Large icon |
| `icon-512x512.png` | 512×512 | Extra large, maskable |

### Icon Guidelines

**Design Tips:**
- Use simple, recognizable designs
- Avoid text (it becomes unreadable at small sizes)
- Use solid backgrounds or transparency
- Test at different sizes
- Ensure good contrast

**Maskable Icons:**
- Add `"purpose": "any maskable"` to manifest
- Include safe zone (80% of canvas)
- Test with [Maskable.app](https://maskable.app/)

### Icon Generation Tools

**Recommended:**
1. [PWA Asset Generator](https://www.pwabuilder.com/imageGenerator)
   - Upload one image, get all sizes
   - Generates maskable icons
   - Free and easy

2. [RealFaviconGenerator](https://realfavicongenerator.net/)
   - Comprehensive icon generation
   - Includes all platforms
   - Preview on different devices

3. [Favicon.io](https://favicon.io/)
   - Simple and fast
   - Text to icon generator
   - PNG to ICO converter

**Manual Creation:**
- Use Figma, Sketch, or Photoshop
- Start with 512×512 canvas
- Export at different sizes
- Optimize with TinyPNG

---

## Install Prompt

### Using the Component

Add to your layout:

```tsx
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

### Customizing the Prompt

Edit `components/InstallPrompt.tsx`:

```tsx
// Change the prompt text
<p className="text-sm text-gray-600">
  Your custom message here
</p>

// Change button styles
<Button variant="primary" onClick={handleInstall}>
  Install Now
</Button>
```

### Disabling the Prompt

Remove the component from your layout or add a condition:

```tsx
{process.env.NEXT_PUBLIC_SHOW_INSTALL_PROMPT === "true" && (
  <InstallPrompt />
)}
```

---

## Offline Support

### Offline Page

Customize `public/offline.html`:

```html
<h1>You're Offline</h1>
<p>Your custom offline message</p>
```

**Features:**
- Connection status detection
- Automatic retry button
- Visual feedback
- Responsive design

### Testing Offline Mode

**Chrome DevTools:**
1. Open DevTools (F12)
2. Go to Network tab
3. Select "Offline" from throttling dropdown
4. Reload page

**Manual Test:**
1. Build the app: `npm run build`
2. Start production server: `npm start`
3. Open in browser
4. Disconnect internet
5. Navigate the app

---

## Testing Your PWA

### Lighthouse Audit

**Run in Chrome DevTools:**
1. Open DevTools (F12)
2. Go to Lighthouse tab
3. Select "Progressive Web App"
4. Click "Generate report"

**Target Scores:**
- PWA: 100/100
- Performance: 90+
- Accessibility: 90+
- Best Practices: 90+
- SEO: 90+

### PWA Checklist

- [ ] Manifest is valid and accessible
- [ ] Service worker registers successfully
- [ ] App is installable
- [ ] Icons display correctly
- [ ] Offline page works
- [ ] Theme colors match design
- [ ] App loads fast (< 3s)
- [ ] Works on mobile devices
- [ ] HTTPS enabled (required for PWA)

### Testing Tools

**Online:**
- [PWA Builder](https://www.pwabuilder.com/) - Test and package your PWA
- [Lighthouse](https://developers.google.com/web/tools/lighthouse) - Audit tool
- [Web.dev Measure](https://web.dev/measure/) - Performance testing

**Browser DevTools:**
- Chrome: Application tab > Manifest, Service Workers
- Firefox: about:debugging > Service Workers
- Safari: Develop > Service Workers

---

## Deployment

### Requirements

**HTTPS is Required:**
- PWAs only work over HTTPS
- Use a platform with automatic SSL (Vercel, Netlify)
- Or configure SSL manually

### Vercel Deployment

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Add environment variables in dashboard
```

PWA features work automatically on Vercel.

### Manual Deployment

1. Build: `npm run build`
2. Ensure HTTPS is configured
3. Deploy the `.next` folder
4. Set environment variables
5. Test PWA features

---

## Troubleshooting

### Service Worker Not Registering

**Check:**
- Running in production mode (`npm run build && npm start`)
- HTTPS is enabled (or localhost)
- No console errors
- Service worker file exists in `public/`

**Fix:**
```bash
# Clear cache and rebuild
rm -rf .next public/sw.js
npm run build
```

### Install Prompt Not Showing

**Reasons:**
- App already installed
- User dismissed prompt before
- Not on HTTPS
- Manifest is invalid
- Browser doesn't support PWA

**Fix:**
```javascript
// Clear localStorage
localStorage.removeItem("pwa-install-dismissed");

// Uninstall app and try again
```

### Icons Not Displaying

**Check:**
- Files exist in `public/` directory
- Paths in manifest are correct
- File sizes match manifest
- PNG format is used

**Fix:**
```bash
# Verify files
ls -la public/icon-*.png

# Check manifest
cat public/manifest.json | grep icon
```

### Offline Mode Not Working

**Check:**
- Service worker is registered
- Running in production mode
- Cache is populated (visit pages first)
- Network tab shows cached responses

**Fix:**
```bash
# Rebuild and test
npm run build
npm start

# Test in incognito mode
```

### Caching Issues

**Clear all caches:**
```javascript
// In browser console
caches.keys().then(keys => {
  keys.forEach(key => caches.delete(key));
});
```

**Or use DevTools:**
1. Application tab
2. Clear storage
3. Check all options
4. Click "Clear site data"

---

## Best Practices

### Performance

1. **Optimize Images**
   - Use Next.js Image component
   - Compress images (TinyPNG, Squoosh)
   - Use WebP format

2. **Minimize Bundle Size**
   - Code splitting
   - Dynamic imports
   - Tree shaking

3. **Cache Strategically**
   - Cache static assets aggressively
   - Use NetworkFirst for dynamic content
   - Set appropriate expiration times

### User Experience

1. **Fast Loading**
   - Target < 3s load time
   - Show loading states
   - Use skeleton screens

2. **Offline Experience**
   - Provide meaningful offline page
   - Cache critical pages
   - Show connection status

3. **Installation**
   - Don't be too aggressive with prompts
   - Allow users to dismiss
   - Show value proposition

### Security

1. **HTTPS Only**
   - Never deploy PWA without HTTPS
   - Use automatic SSL certificates

2. **Content Security Policy**
   - Add CSP headers
   - Restrict resource loading

3. **Regular Updates**
   - Keep dependencies updated
   - Test after updates
   - Monitor for vulnerabilities

---

## Advanced Features

### Push Notifications

Add push notification support:

```typescript
// Request permission
const permission = await Notification.requestPermission();

// Subscribe to push
const subscription = await registration.pushManager.subscribe({
  userVisibleOnly: true,
  applicationServerKey: PUBLIC_KEY,
});
```

### Background Sync

Sync data when connection is restored:

```typescript
// Register sync
await registration.sync.register('sync-data');

// Handle sync event
self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-data') {
    event.waitUntil(syncData());
  }
});
```

### App Shortcuts

Add shortcuts to manifest:

```json
{
  "shortcuts": [
    {
      "name": "New Post",
      "url": "/new",
      "icons": [{ "src": "/icon-192x192.png", "sizes": "192x192" }]
    }
  ]
}
```

---

## Resources

**Documentation:**
- [MDN PWA Guide](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)
- [web.dev PWA](https://web.dev/progressive-web-apps/)
- [Next.js PWA](https://github.com/shadowwalker/next-pwa)

**Tools:**
- [PWA Builder](https://www.pwabuilder.com/)
- [Workbox](https://developers.google.com/web/tools/workbox)
- [Lighthouse](https://developers.google.com/web/tools/lighthouse)

**Testing:**
- [Maskable.app](https://maskable.app/) - Test maskable icons
- [Web.dev Measure](https://web.dev/measure/) - Performance testing
- [PWA Checklist](https://web.dev/pwa-checklist/) - Comprehensive checklist

---

**Need Help?**
- Check [SETUP.md](./SETUP.md) for initial setup
- See [README.md](./README.md) for project overview
- Open an issue on GitHub
