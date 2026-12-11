import { cache } from "react";

// 1 November to 25 December, both inclusive, as month * 100 + day.
const SEASON_START = 1101;
const SEASON_END = 1225;

const nzCalendarDay = new Intl.DateTimeFormat("en-US", {
  timeZone: "Pacific/Auckland",
  month: "2-digit",
  day: "2-digit",
});

/**
 * Whether this render is inside the Christmas season, on New Zealand time so
 * that it turns on and off on Hamilton's clock rather than the server's.
 *
 * Server-only. The site layout passes the result down as `festive`; client
 * components take it as a prop and never consult the clock themselves, so a
 * page's HTML and its hydrated state agree. See "Seasonal Theming" in CLAUDE.md
 * for caching, the `CHRISTMAS_THEME` override, and how to retire the theme.
 */
export const christmasSeason = cache((): boolean => {
  const override = process.env.CHRISTMAS_THEME?.trim().toLowerCase();
  if (override === "on") return true;
  if (override === "off") return false;

  // "11/01" for 1 November becomes 1101, which makes the season a plain range test.
  const monthDay = Number(nzCalendarDay.format(new Date()).replace("/", ""));
  return monthDay >= SEASON_START && monthDay <= SEASON_END;
});
