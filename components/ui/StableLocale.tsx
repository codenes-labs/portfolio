import type { ReactNode } from "react";

/**
 * Keeps a block the same height in every language. The visible text and the
 * other languages' text share one grid cell, so the cell is as tall as the
 * tallest version. The extra copies are invisible, inert and hidden from
 * assistive technology.
 */
export function StableLocale({
  children,
  ghosts,
  className,
}: {
  children: ReactNode;
  ghosts: ReactNode[];
  className?: string;
}) {
  return (
    <div className={`grid ${className ?? ""}`}>
      <div className="col-start-1 row-start-1">{children}</div>
      {ghosts.map((ghost, index) => (
        <div
          key={index}
          aria-hidden="true"
          inert
          className="invisible col-start-1 row-start-1 select-none"
        >
          {ghost}
        </div>
      ))}
    </div>
  );
}
