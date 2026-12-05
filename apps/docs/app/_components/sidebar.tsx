'use client';

import NextLink from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { IconButton } from '@vladimirmysko/stomme';
import { Cross2Icon, HamburgerMenuIcon } from '@vladimirmysko/stomme/icons';

import { AppearanceToggle } from './appearance-toggle';
import styles from './docs.module.css';
import { navigation } from './navigation';

/**
 * A sticky column beside the page from `sm` up; below it, a bar across the top
 * whose menu button opens the same list.
 */
export function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => {
    setOpen(false);
  };

  return (
    <aside className={styles.sidebar}>
      <div className={styles.sidebarHeader}>
        <NextLink href="/" className={styles.wordmark} onClick={close}>
          Stomme
        </NextLink>
        <div className={styles.sidebarActions}>
          <AppearanceToggle />
          <IconButton
            variant="ghost"
            color="gray"
            className={styles.menuButton}
            aria-label={open ? 'Close navigation' : 'Open navigation'}
            aria-expanded={open}
            aria-controls="docs-navigation"
            onClick={() => {
              setOpen((value) => !value);
            }}
          >
            {open ? <Cross2Icon /> : <HamburgerMenuIcon />}
          </IconButton>
        </div>
      </div>

      <nav
        id="docs-navigation"
        aria-label="Documentation"
        className={styles.nav}
        data-open={open || undefined}
      >
        {navigation.map((group) => (
          <div key={group.title} className={styles.navGroup}>
            <h2 className={styles.navHeading}>{group.title}</h2>
            <ul className={styles.navList}>
              {group.items.map((item) => (
                <li key={item.href}>
                  <NextLink
                    href={item.href}
                    className={styles.navLink}
                    aria-current={item.href === pathname ? 'page' : undefined}
                    onClick={close}
                  >
                    {item.title}
                  </NextLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}
