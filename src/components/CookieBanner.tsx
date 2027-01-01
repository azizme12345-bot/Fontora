import { useState, useEffect } from 'react';
import { ShieldCheck, X } from 'lucide-react';

interface CookieBannerProps {
  navigate: (route: string) => void;
}

const NOTICE_KEY = 'fontora_privacy_notice_dismissed_v2';

/**
 * Informational privacy notice only — NOT a Google-certified CMP or IAB TCF banner.
 * EEA/UK/Switzerland & US state ad consent must be configured via Google AdSense
 * Privacy & Messaging in the AdSense dashboard.
 */
export function CookieBanner({ navigate }: CookieBannerProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      if (!localStorage.getItem(NOTICE_KEY)) {
        setVisible(true);
      }
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const handleClose = () => {
    try {
      localStorage.setItem(NOTICE_KEY, '1');
    } catch {
      // Ignore storage restrictions
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Privacy information notice"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 sm:max-w-md z-40 bg-white/95 dark:bg-[#121215]/95 backdrop-blur-md border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 shadow-2xl"
    >
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-lg bg-indigo-500/12 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0 mt-0.5">
          <ShieldCheck className="w-4 h-4" aria-hidden="true" />
        </div>
        <div className="flex-1 space-y-2 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
          <p>
            This site stores favorites and theme preferences in your browser and loads third-party services including Google AdSense and Google Fonts. Read our{' '}
            <a
              href="/privacy-policy"
              onClick={(e) => {
                e.preventDefault();
                navigate('privacy-policy');
              }}
              className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline"
            >
              Privacy Policy
            </a>
            {' '}for details.
          </p>
          <div className="flex items-center gap-2 pt-0.5">
            <button
              type="button"
              onClick={handleClose}
              className="px-3.5 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-zinc-100 dark:hover:bg-white dark:text-zinc-950 font-semibold transition-colors cursor-pointer"
            >
              Close notice
            </button>
          </div>
        </div>
        <button
          type="button"
          onClick={handleClose}
          className="p-1 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer shrink-0"
          aria-label="Close privacy notice"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
