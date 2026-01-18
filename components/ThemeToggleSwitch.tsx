'use client';

import { useTheme } from '@/lib/theme-provider';
import { Sun, Moon } from 'lucide-react';

/**
 * ThemeToggleSwitch component with iOS-style toggle.
 * Minimalist design for use in settings page.
 * 
 * @example
 * ```tsx
 * import ThemeToggleSwitch from '@/components/ThemeToggleSwitch';
 * 
 * export default function SettingsPage() {
 *   return (
 *     <div>
 *       <ThemeToggleSwitch />
 *     </div>
 *   );
 * }
 * ```
 */
export default function ThemeToggleSwitch() {
  const { theme, setTheme } = useTheme();
  
  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <button
      onClick={toggleTheme}
      className="theme-switch"
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      <div className="theme-switch-track">
        <div className="theme-switch-thumb">
          {theme === 'light' ? <Sun size={14} /> : <Moon size={14} />}
        </div>
      </div>
      <span className="theme-switch-label">
        {theme === 'light' ? 'Light' : 'Dark'}
      </span>
    </button>
  );
}
