/**
 * The box of each piece of Christmas artwork.
 *
 * A piece's `<symbol>` in `./defs.tsx` and every instance of it must use the
 * same box: a `<use>` begins at the origin of its own coordinate system, so a
 * box that starts anywhere else is drawn offset. Both read it from here.
 *
 * This module is deliberately just data, so client components can import it
 * without pulling in the artwork itself.
 */
export const ARTWORK = {
  garland: "0 0 327 276",
  holly: "0 0 128 128",
  sparkle: "0 0 24 24",
  snowflake: "0 0 24 24",
  baubles: "0 0 440 190",
  hat: "0 0 39 29",
} as const;

export type Artwork = keyof typeof ARTWORK;
