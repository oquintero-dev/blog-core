import { useSyncExternalStore } from 'react';
import { isDarkTheme, onThemeChange, setTheme } from '../theme/theme.ts';

interface Props {
  label: string;
}

// The server cannot know the visitor's theme.
const isDarkOnServer = () => false;

export default function ThemeToggle({ label }: Props) {
  const isDark = useSyncExternalStore(onThemeChange, isDarkTheme, isDarkOnServer);

  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label={label}
      aria-pressed={isDark}
      title={label}
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" />
      </svg>
    </button>
  );
}
