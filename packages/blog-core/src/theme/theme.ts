export type Theme = 'light' | 'dark';

/** Also read by the inline script in ThemeStyles.astro. */
export const THEME_STORAGE_KEY = 'blog-theme';

const systemPrefersDark = () => window.matchMedia('(prefers-color-scheme: dark)');

/** The visitor's choice, or the system preference until they make one. */
export function isDarkTheme(): boolean {
  const chosen = document.documentElement.dataset['theme'];
  return chosen ? chosen === 'dark' : systemPrefersDark().matches;
}

export function setTheme(theme: Theme): void {
  document.documentElement.dataset['theme'] = theme;
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage can be blocked: the choice then lasts until the next page.
  }
}

/** Calls back when the theme changes here, in another tab or in the system. */
export function onThemeChange(callback: () => void): () => void {
  const fromOtherTab = ({ key, newValue }: StorageEvent) => {
    if (key === THEME_STORAGE_KEY && (newValue === 'light' || newValue === 'dark')) {
      document.documentElement.dataset['theme'] = newValue;
    }
  };
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributeFilter: ['data-theme'] });
  const system = systemPrefersDark();
  system.addEventListener('change', callback);
  window.addEventListener('storage', fromOtherTab);

  return () => {
    observer.disconnect();
    system.removeEventListener('change', callback);
    window.removeEventListener('storage', fromOtherTab);
  };
}
