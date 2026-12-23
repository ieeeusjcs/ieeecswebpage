import { useCallback, useEffect, useState } from 'react';

const KEY = 'theme';
const query = '(prefers-color-scheme: dark)';

function getInitial() {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    /* storage unavailable */
  }
  return window.matchMedia(query).matches ? 'dark' : 'light';
}

export default function useTheme() {
  const [theme, setTheme] = useState(getInitial);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  // Follow system changes until the user picks explicitly.
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = (e) => {
      try {
        if (localStorage.getItem(KEY)) return;
      } catch {
        /* ignore */
      }
      setTheme(e.matches ? 'dark' : 'light');
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const set = useCallback((next) => {
    setTheme(next);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* ignore */
    }
  }, []);

  const toggleTheme = useCallback(() => set(theme === 'dark' ? 'light' : 'dark'), [set, theme]);

  return { theme, isDark: theme === 'dark', toggleTheme, setTheme: set };
}
