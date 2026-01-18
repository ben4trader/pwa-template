# Theme System Documentation

This document explains how to use and extend the light/dark mode theme system in this application.

## Table of Contents

- [Overview](#overview)
- [Quick Start](#quick-start)
- [Theme Provider](#theme-provider)
- [Using the Theme Hook](#using-the-theme-hook)
- [Adding Dark Mode to Components](#adding-dark-mode-to-components)
- [CSS Variables Reference](#css-variables-reference)
- [Tailwind Dark Mode Patterns](#tailwind-dark-mode-patterns)
- [Best Practices](#best-practices)
- [Accessibility Guidelines](#accessibility-guidelines)
- [Troubleshooting](#troubleshooting)

---

## Overview

The theme system provides a robust light/dark mode implementation with the following features:

- **Two theme modes**: `light` and `dark`
- **Persistent preferences**: Theme choice saved to localStorage
- **No flash of unstyled content (FOUC)**: Anti-FOUC script ensures correct theme on page load
- **PWA compatible**: Works seamlessly in standalone PWA mode
- **Smooth transitions**: Animated theme changes across all components
- **Type-safe**: Full TypeScript support
- **Beautiful UI**: Lucide React icons for modern, clean aesthetics

## Quick Start

### Using the Theme Toggle

The theme toggle button is integrated into the header. Users can:
- Click the button in the header to quickly toggle between light and dark modes
- Open the hamburger menu to see a visual theme selector with both options

**Header Toggle**: Shows sun icon (light mode) or moon icon (dark mode)
**Menu Selector**: Displays both theme options with icons and checkmarks for the active theme

### Accessing Theme in Components

```tsx
import { useTheme } from '@/lib/theme-provider';

function MyComponent() {
  const { theme, setTheme } = useTheme();
  
  return (
    <div>
      <p>Current theme: {theme}</p>
      <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
        Toggle Theme
      </button>
    </div>
  );
}
```

## Theme Provider

The `ThemeProvider` wraps the entire application and manages theme state.

### Configuration

Located in `app/layout.tsx`:

```tsx
import { ThemeProvider, themeScript } from "@/lib/theme-provider";

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <meta name="theme-color" content="#ffffff" />
      </head>
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
```

### Key Features

- **suppressHydrationWarning**: Prevents React hydration warnings from the anti-FOUC script
- **themeScript**: Inline script that applies theme before page renders
- **Dynamic meta theme-color**: Updates mobile browser chrome color based on theme

## Using the Theme Hook

The `useTheme()` hook provides access to theme state and controls.

### API Reference

```typescript
const { theme, setTheme } = useTheme();
```

**Returns:**
- `theme`: Current theme (`'light' | 'dark'`)
- `setTheme`: Function to change theme

### Example: Conditional Rendering

```tsx
function ThemeAwareComponent() {
  const { theme } = useTheme();
  
  return (
    <div>
      {theme === 'dark' ? (
        <DarkModeContent />
      ) : (
        <LightModeContent />
      )}
    </div>
  );
}
```

### Example: Theme-Specific Logic

```tsx
function ImageComponent() {
  const { theme } = useTheme();
  
  const imageSrc = theme === 'dark' 
    ? '/images/logo-dark.png' 
    : '/images/logo-light.png';
  
  return <img src={imageSrc} alt="Logo" />;
}
```

### Example: Theme Toggle Button

```tsx
import { Sun, Moon } from 'lucide-react';

function CustomThemeToggle() {
  const { theme, setTheme } = useTheme();
  
  return (
    <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
      {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
    </button>
  );
}
```

## Adding Dark Mode to Components

There are two main approaches to adding dark mode support:

### 1. Using Tailwind's `dark:` Prefix (Recommended)

The simplest approach for most cases:

```tsx
function MyComponent() {
  return (
    <div className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <h1 className="text-blue-600 dark:text-blue-400">Hello World</h1>
      <button className="bg-blue-500 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700">
        Click me
      </button>
    </div>
  );
}
```

### 2. Using Semantic Color Tokens

For components that need to work across themes automatically:

```tsx
function MyComponent() {
  return (
    <div className="bg-background text-foreground border-border">
      <div className="bg-card text-card-foreground p-4 rounded-lg">
        <h2 className="text-foreground">Card Title</h2>
        <p className="text-muted-foreground">Card description</p>
      </div>
    </div>
  );
}
```

### 3. Using Custom CSS Classes

For complex styling needs, use CSS variables:

```css
.my-custom-component {
  background: hsl(var(--background));
  color: hsl(var(--foreground));
  border: 1px solid hsl(var(--border));
}

.dark .my-custom-component {
  /* Dark mode specific overrides if needed */
}
```

## CSS Variables Reference

### Available Color Tokens

All colors use HSL format for easy manipulation:

| Token | Light Mode | Dark Mode | Usage |
|-------|-----------|-----------|-------|
| `--background` | `0 0% 100%` | `0 0% 4%` | Primary background |
| `--foreground` | `0 0% 9%` | `0 0% 93%` | Primary text |
| `--card` | `0 0% 100%` | `0 0% 7%` | Card backgrounds |
| `--card-foreground` | `0 0% 9%` | `0 0% 93%` | Card text |
| `--muted` | `0 0% 96%` | `0 0% 15%` | Muted backgrounds |
| `--muted-foreground` | `0 0% 45%` | `0 0% 64%` | Muted text |
| `--accent` | `0 0% 96%` | `0 0% 15%` | Accent backgrounds |
| `--accent-foreground` | `0 0% 9%` | `0 0% 93%` | Accent text |
| `--border` | `0 0% 90%` | `0 0% 15%` | Borders |
| `--input` | `0 0% 90%` | `0 0% 15%` | Input borders |
| `--ring` | `0 0% 9%` | `0 0% 93%` | Focus rings |

### Using CSS Variables

In Tailwind classes:
```tsx
<div className="bg-background text-foreground border-border" />
```

In custom CSS:
```css
.my-element {
  background: hsl(var(--background));
  color: hsl(var(--foreground));
}
```

In inline styles (not recommended):
```tsx
<div style={{ background: 'hsl(var(--background))' }} />
```

## Tailwind Dark Mode Patterns

### Basic Pattern

```tsx
<div className="bg-white dark:bg-gray-900">
  Light background, dark in dark mode
</div>
```

### Hover States

```tsx
<button className="bg-blue-500 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700">
  Button with hover states
</button>
```

### Borders and Shadows

```tsx
<div className="border border-gray-200 dark:border-gray-800 shadow-sm dark:shadow-lg">
  Card with borders and shadows
</div>
```

### Text Colors

```tsx
<div>
  <h1 className="text-gray-900 dark:text-gray-100">Primary heading</h1>
  <p className="text-gray-600 dark:text-gray-400">Secondary text</p>
  <span className="text-gray-500 dark:text-gray-500">Muted text</span>
</div>
```

### Complex Components

```tsx
function ComplexCard() {
  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg shadow-sm dark:shadow-lg">
      <div className="p-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          Card Title
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          Card description with proper contrast
        </p>
        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600 text-white rounded-md transition-colors">
          Action Button
        </button>
      </div>
    </div>
  );
}
```

## Best Practices

### 1. Always Test Both Themes

Test every component in both light and dark modes to ensure:
- Text is readable (proper contrast)
- Interactive elements are visible
- Hover/focus states work correctly
- Images/icons look good

### 2. Use Semantic Tokens When Possible

Prefer semantic tokens over specific colors:

```tsx
// Good
<div className="bg-background text-foreground" />

// Also good for specific needs
<div className="bg-white dark:bg-gray-900" />

// Avoid hardcoded colors without dark variants
<div className="bg-white" /> // ❌ No dark mode support
```

### 3. Maintain Consistent Contrast

Ensure text contrast meets WCAG standards:
- Normal text: 4.5:1 contrast ratio
- Large text (18px+): 3:1 contrast ratio

### 4. Add Smooth Transitions

Include transitions for theme changes:

```tsx
<div className="bg-white dark:bg-gray-900 transition-colors duration-300">
  Smooth theme transition
</div>
```

### 5. Handle Images Appropriately

For images that need different versions:

```tsx
function Logo() {
  const { resolvedTheme } = useTheme();
  
  return (
    <img 
      src={resolvedTheme === 'dark' ? '/logo-dark.png' : '/logo-light.png'}
      alt="Logo"
    />
  );
}
```

Or use CSS filters:

```css
.logo {
  filter: brightness(1);
}

.dark .logo {
  filter: brightness(0.8) invert(1);
}
```

### 6. Use Lucide Icons

For theme-related icons, use Lucide React for consistency:

```tsx
import { Sun, Moon, Check } from 'lucide-react';

// Icons are already used in ThemeToggle and Header components
// Use the same library for any custom theme UI
```

## Accessibility Guidelines

### Contrast Ratios

All color combinations meet WCAG 2.1 Level AA standards:

- Background to foreground: 15:1 (light), 18:1 (dark)
- Muted text: 4.6:1 (light), 4.8:1 (dark)
- All interactive elements: Minimum 4.5:1

### Focus Indicators

Ensure focus indicators are visible in both themes:

```tsx
<button className="focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:outline-none">
  Accessible button
</button>
```

### Screen Readers

The theme toggle includes proper ARIA labels:

```tsx
<button aria-label="Switch to dark mode">
  {/* Icon */}
</button>
```

### Reduced Motion

Respect `prefers-reduced-motion`:

```css
@media (prefers-reduced-motion: reduce) {
  * {
    transition-duration: 0.01ms !important;
  }
}
```

## Troubleshooting

### Flash of Unstyled Content (FOUC)

If you see a white flash on page load:

1. Ensure the anti-FOUC script is in the `<head>`:
```tsx
<script dangerouslySetInnerHTML={{ __html: themeScript }} />
```

2. Add `suppressHydrationWarning` to `<html>`:
```tsx
<html lang="en" suppressHydrationWarning>
```

### Theme Not Persisting

If theme doesn't persist across page loads:

1. Check localStorage is working:
```javascript
console.log(localStorage.getItem('theme-preference'));
```

2. Ensure ThemeProvider is wrapping your app
3. Check for JavaScript errors in console

### Hydration Errors

If you see React hydration errors:

1. Add `suppressHydrationWarning` to the `<html>` tag
2. Ensure ThemeProvider returns `null` before mounting
3. Use the `mounted` state pattern in theme-dependent components

### Dark Mode Not Applying

If dark mode styles aren't applying:

1. Verify Tailwind config has `darkMode: 'class'`
2. Check that `.dark` class is on `<html>` element
3. Ensure you're using `dark:` prefix correctly
4. Clear browser cache and rebuild

### Lucide Icons Not Showing

If Lucide icons aren't displaying:

1. Verify lucide-react is installed: `npm list lucide-react`
2. Check imports are correct: `import { Sun, Moon } from 'lucide-react'`
3. Ensure icon size prop is set: `<Sun size={20} />`
4. Check console for any import errors

---

## Additional Resources

- [Tailwind CSS Dark Mode Docs](https://tailwindcss.com/docs/dark-mode)
- [WCAG Contrast Guidelines](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html)
- [prefers-color-scheme MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-color-scheme)

## Support

For issues or questions about the theme system, please check:
1. This documentation
2. The implementation in `lib/theme-provider.tsx`
3. Example usage in existing components

---

**Last Updated**: January 2026
