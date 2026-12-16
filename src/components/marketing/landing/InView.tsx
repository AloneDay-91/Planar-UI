"use client";

import * as React from "react";

import "./landing.css";

/**
 * Marks its block once it scrolls into view so the lp-* classes in
 * landing.css can play. Runs once; the final state is the static one.
 */
export function InView({
  children,
  className,
  threshold = 0.25,
}: {
  children: React.ReactNode;
  className?: string;
  threshold?: number;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [armed, setArmed] = React.useState(false);
  const [inView, setInView] = React.useState(false);

  React.useEffect(() => {
    const node = ref.current;
    if (!node) return;
    setArmed(true);
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <div
      ref={ref}
      className={className}
      data-animate={armed ? "" : undefined}
      data-in-view={inView ? "" : undefined}
    >
      {children}
    </div>
  );
}
