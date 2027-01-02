'use client';

import { useEffect, useState } from 'react';
import { useMantineColorScheme } from '@mantine/core';
import classes from './ThemeToggle.module.css';

export function ThemeToggle() {
  const { setColorScheme } = useMantineColorScheme();
  const [scheme, setScheme] = useState<'dark' | 'light'>('dark');

  // The attribute is what the page is actually painted with, including the OS preference.
  useEffect(() => {
    const root = document.documentElement;
    const read = () => setScheme(root.dataset.mantineColorScheme === 'light' ? 'light' : 'dark');
    read();
    const observer = new MutationObserver(read);
    observer.observe(root, { attributes: true, attributeFilter: ['data-mantine-color-scheme'] });
    return () => observer.disconnect();
  }, []);

  return (
    <button
      type="button"
      className={classes.toggle}
      aria-pressed={scheme === 'dark'}
      aria-label="Dark mode"
      title="Dark mode"
      onClick={() => setColorScheme(scheme === 'dark' ? 'light' : 'dark')}
    >
      {/* Both icons render on the server; CSS shows the one for the theme the button switches to. */}
      <svg className={classes.sun} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </svg>
      <svg className={classes.moon} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
    </button>
  );
}
