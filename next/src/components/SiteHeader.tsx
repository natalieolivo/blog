'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Burger, Collapse } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { site } from '@/config/site';
import { ThemeToggle } from './ThemeToggle';
import classes from './SiteHeader.module.css';

const MENU_ID = 'nav-menu';

const withSlash = (path: string) => (path.endsWith('/') ? path : `${path}/`);

function NavList({ pathname, className }: { pathname: string; className: string }) {
  return (
    <ul className={className}>
      {site.nav.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            className={classes.link}
            aria-current={withSlash(pathname) === withSlash(item.href) ? 'page' : undefined}
          >
            {item.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [opened, { close, toggle }] = useDisclosure(false);
  const burger = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    close();
  }, [pathname, close]);

  useEffect(() => {
    if (!opened) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      close();
      burger.current?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (header.current && !header.current.contains(e.target as Node)) close();
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [opened, close]);

  return (
    <header className={classes.header} ref={header}>
      <div className={classes.inner}>
        <div className={classes.row}>
          <Link href="/" className={classes.brand} aria-label={site.title}>
            {site.brand}
          </Link>
          <nav className={classes.nav} aria-label="Main navigation">
            <NavList pathname={pathname} className={classes.desktopLinks} />
            <div className={classes.mobileMenu}>
              <Collapse expanded={opened} id={MENU_ID}>
                <NavList pathname={pathname} className={classes.mobileLinks} />
              </Collapse>
            </div>
          </nav>
          <div className={classes.actions}>
            <ThemeToggle />
            <Burger
              ref={burger}
              opened={opened}
              onClick={toggle}
              size="sm"
              hiddenFrom="md"
              style={{ '--burger-color': 'var(--text-primary)' }}
              aria-label="Toggle navigation menu"
              aria-expanded={opened}
              aria-controls={MENU_ID}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
