"use client";

import { usePathname } from "next/navigation";

/**
 * Whether the shared header and footer should be dressed for Christmas: the
 * server's `festive` (see `src/lib/christmas.ts`) AND this being the homepage,
 * the only page the theme belongs to.
 *
 * The route is known during server rendering too, so the right markup is baked
 * into each page's HTML rather than swapped in after it loads. See "Seasonal
 * Theming" in CLAUDE.md for the rest.
 */
export function useChristmasTheme(festive: boolean): boolean {
  const onHomepage = usePathname() === "/";
  return festive && onHomepage;
}
