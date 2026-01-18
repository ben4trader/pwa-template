"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

/**
 * InstallPrompt component for PWA installation.
 * 
 * Shows a prompt to install the app when the browser supports it.
 * Automatically hides after installation or dismissal.
 * 
 * @example
 * ```tsx
 * import { InstallPrompt } from '@/components/InstallPrompt';
 * 
 * export default function Layout({ children }) {
 *   return (
 *     <>
 *       <InstallPrompt />
 *       {children}
 *     </>
 *   );
 * }
 * ```
 */
export function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    // Check if already installed
    const isStandalone = window.matchMedia(
      "(display-mode: standalone)"
    ).matches;
    if (isStandalone) {
      return;
    }

    // Check if user has dismissed the prompt before
    const dismissed = localStorage.getItem("pwa-install-dismissed");
    if (dismissed) {
      return;
    }

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setShowPrompt(true);
    };

    window.addEventListener("beforeinstallprompt", handler);

    return () => {
      window.removeEventListener("beforeinstallprompt", handler);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;

    if (outcome === "accepted") {
      console.log("User accepted the install prompt");
    } else {
      console.log("User dismissed the install prompt");
    }

    setDeferredPrompt(null);
    setShowPrompt(false);
  };

  const handleDismiss = () => {
    localStorage.setItem("pwa-install-dismissed", "true");
    setShowPrompt(false);
  };

  if (!showPrompt) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-gradient-to-t from-black/80 to-transparent dark:from-black/90 backdrop-blur-sm">
      <div className="container mx-auto max-w-2xl">
        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-2xl p-6 flex items-center justify-between gap-4 flex-wrap border border-gray-200 dark:border-gray-800">
          <div className="flex-1 min-w-[200px]">
            <h3 className="font-semibold text-lg mb-1 text-gray-900 dark:text-gray-100">Install App</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Install this app on your device for quick and easy access.
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={handleDismiss}>
              Not Now
            </Button>
            <Button variant="primary" onClick={handleInstall}>
              Install
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
