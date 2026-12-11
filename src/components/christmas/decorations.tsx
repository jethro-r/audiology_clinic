import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ARTWORK, type Artwork } from "./artwork";

/**
 * Decorations for the Christmas-season homepage. They are purely visual: hidden
 * from assistive technology and inert to the pointer, so they can sit over or
 * under content without getting in its way.
 *
 * Each one places a piece of the artwork in `./defs.tsx`, which the homepage
 * mounts once.
 */

const ORNAMENT = "pointer-events-none select-none";

/**
 * Classes for a box that holds decorations. `relative` gives them their
 * coordinate space and `overflow-hidden` keeps them inside it. `isolate` makes
 * the box its own stacking context: without it, a layer at `-z-10` would slip
 * behind the box's own background and vanish.
 */
export const DECORATED = "relative isolate overflow-hidden";

/** A placed piece of artwork. Its box is the artwork's own, so the two cannot disagree. */
function Ornament({ name, className }: { name: Artwork; className?: string }) {
  return (
    <svg viewBox={ARTWORK[name]} aria-hidden="true" className={cn(ORNAMENT, className)}>
      <use href={`#xm-${name}`} />
    </svg>
  );
}

type Corner = "tl" | "tr" | "bl" | "br";

// Where each corner sits, and how to mirror the garland — drawn for a top-right
// one — onto it.
const GARLAND_CORNER: Record<Corner, string> = {
  tr: "right-0 top-0",
  tl: "left-0 top-0 -scale-x-100",
  br: "right-0 bottom-0 -scale-y-100",
  bl: "left-0 bottom-0 -scale-x-100 -scale-y-100",
};

/**
 * Fir sprigs, leaves and berries hugging a corner of the parent, which must be
 * `DECORATED`. `className` sets the size.
 */
export function Garland({ corner, className }: { corner: Corner; className?: string }) {
  return <Ornament name="garland" className={cn("absolute", GARLAND_CORNER[corner], className)} />;
}

// Holly leaves point up by default; each corner turns them outward, with the
// berries on the corner itself.
const HOLLY_CORNER: Record<Corner, string> = {
  tl: "-left-7 -top-7 -rotate-45",
  tr: "-right-7 -top-7 rotate-45",
  bl: "-bottom-7 -left-7 -rotate-[135deg]",
  br: "-bottom-7 -right-7 rotate-[135deg]",
};

/**
 * Holly on the outer corners of a grid of cards, which must be `relative`. The
 * top-right sprig waits for a second column (`sm`), so that a lone card is not
 * dressed on both of its top corners.
 */
export function HollyCorners({ bottomLeft = false }: { bottomLeft?: boolean }) {
  return (
    <>
      <Ornament name="holly" className={cn("absolute z-10 h-[72px] w-[72px]", HOLLY_CORNER.tl)} />
      <Ornament name="holly" className={cn("absolute z-10 hidden h-[72px] w-[72px] sm:block", HOLLY_CORNER.tr)} />
      {bottomLeft && <Ornament name="holly" className={cn("absolute z-10 h-16 w-16", HOLLY_CORNER.bl)} />}
    </>
  );
}

/** A gold sparkle. `className` places and sizes it inside a `SparkleScatter`. */
export function Sparkle({ className }: { className: string }) {
  return <Ornament name="sparkle" className={cn("absolute text-secondary", className)} />;
}

/** A silver snowflake. `className` places and sizes it inside a `SparkleScatter`. */
export function Snowflake({ className }: { className: string }) {
  return <Ornament name="snowflake" className={cn("absolute text-muted-light", className)} />;
}

/**
 * A loose scatter of `Sparkle`s and `Snowflake`s across the parent, behind its
 * content. On narrow screens a heading runs nearly edge to edge, so there is
 * usually only room for them in the padding above it until `lg`.
 */
export function SparkleScatter({ children }: { children: ReactNode }) {
  return (
    <div aria-hidden="true" className={cn(ORNAMENT, "absolute inset-0 -z-10")}>
      {children}
    </div>
  );
}

/**
 * Ornaments on strings, hanging from both top corners of the parent, behind
 * its content. Each side is 440 wide, narrowed on smaller screens so that the
 * two never meet, nor reach a heading between them.
 */
export function Baubles() {
  const size = "absolute top-0 -z-10 w-40 text-white/15 md:w-[260px] lg:w-[360px] xl:w-[440px]";
  return (
    <>
      <Ornament name="baubles" className={cn(size, "left-0")} />
      <Ornament name="baubles" className={cn(size, "right-0 -scale-x-100")} />
    </>
  );
}

/** A sparse drift of snow over the whole of the parent, behind its content. */
export function Snow() {
  return (
    <svg aria-hidden="true" className={cn(ORNAMENT, "absolute inset-0 -z-10")}>
      <rect width="100%" height="100%" fill="url(#xm-snow)" />
    </svg>
  );
}

/** A Santa hat, for perching on the logo. */
export function SantaHat({ className }: { className: string }) {
  return <Ornament name="hat" className={className} />;
}
