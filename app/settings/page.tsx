import ThemeToggleSwitch from '@/components/ThemeToggleSwitch';

export const metadata = {
  title: 'Settings',
  description: 'Manage your app settings and preferences',
};

export default function SettingsPage() {
  return (
    <main className="settings-page">
      <div className="settings-container">
        <h1 className="settings-title">Settings</h1>
        
        <div className="settings-section">
          <div className="setting-item">
            <div className="setting-info">
              <h3>Theme</h3>
              <p>Choose your preferred color scheme</p>
            </div>
            <ThemeToggleSwitch />
          </div>
          
          {/* Future settings can be added here */}
        </div>
      </div>
    </main>
  );
}
