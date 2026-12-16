import type { CSSProperties, ReactNode } from "react";

import { cn } from "@/lib/utils";

const fades = {
  none: "none",
  /** Fades out toward the right and the bottom: the content runs off the corner. */
  corner:
    "linear-gradient(to right, #000 62%, transparent), linear-gradient(to bottom, #000 58%, transparent)",
  bottom: "linear-gradient(to bottom, #000 58%, transparent)",
  right: "linear-gradient(to right, #000 62%, transparent)",
} as const;

/**
 * A product shot cut by its frame: the content is bigger than the box, so it
 * is clipped on the side and fades out, the way the design tools crop a screen.
 */
export function Bleed({
  children,
  fade = "corner",
  className,
  innerClassName,
}: {
  children: ReactNode;
  fade?: keyof typeof fades;
  className?: string;
  /** Where the content starts inside the frame, as offsets and a width. */
  innerClassName?: string;
}) {
  const mask = {
    WebkitMaskImage: fades[fade],
    maskImage: fades[fade],
    WebkitMaskComposite: "source-in",
    maskComposite: "intersect",
  } as CSSProperties;

  return (
    <div className={cn("relative overflow-hidden", className)}>
      <div aria-hidden inert className="absolute inset-0" style={mask}>
        <div className={cn("absolute", innerClassName)}>{children}</div>
      </div>
    </div>
  );
}
