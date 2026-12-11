"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { DECORATED, Garland, Snow } from "@/components/christmas/decorations";
import { useChristmasTheme } from "@/hooks/useChristmasTheme";

/**
 * The <footer> element, around server-rendered content. It is a client
 * component for one reason: only the client knows the route, and the Christmas
 * dressing is for the homepage (`useChristmasTheme`).
 */
export default function FooterShell({
  festive,
  className,
  children,
}: {
  festive: boolean;
  className: string;
  children: ReactNode;
}) {
  const themed = useChristmasTheme(festive);

  return (
    <footer className={cn(className, themed && DECORATED)}>
      {themed && (
        <>
          <Snow />
          {/* Beside the contact column, once the page is wide enough for its
              text to stop short of the corner. */}
          <Garland corner="tr" className="hidden w-[190px] opacity-80 xl:block 2xl:w-[220px]" />
        </>
      )}
      {children}
    </footer>
  );
}
