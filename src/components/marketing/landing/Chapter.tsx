import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { InView } from "@/components/marketing/landing/InView";
import {
  closedGridClassName,
  delay,
} from "@/components/marketing/landing/motion";
import { cn } from "@/lib/utils";

export const chapterTitleClassName =
  "font-heading text-2xl leading-tight font-normal tracking-[-0.02em] text-balance md:text-[1.875rem] md:leading-[1.25]";

/**
 * Section opener: the title on the left, the copy and one link on the right.
 * `centered` stacks both in the middle for the full-width sections.
 */
export function Chapter({
  id,
  title,
  children,
  link,
  centered = false,
  className,
}: {
  id?: string;
  title: ReactNode;
  children: ReactNode;
  link?: { href: string; label: string };
  centered?: boolean;
  className?: string;
}) {
  if (centered) {
    return (
      <div
        className={cn(
          "mx-auto mb-12 flex max-w-2xl flex-col items-center text-center",
          className,
        )}
      >
        <h2 id={id} className={chapterTitleClassName}>
          {title}
        </h2>
        <p className="mt-4 text-[15px] leading-relaxed text-pretty text-muted-foreground">
          {children}
        </p>
      </div>
    );
  }

  return (
    <div className={cn("mb-12 grid gap-4 lg:grid-cols-2 lg:gap-16", className)}>
      <h2 id={id} className={chapterTitleClassName}>
        {title}
      </h2>
      <div className="flex flex-col justify-end gap-4">
        <p className="text-[15px] leading-relaxed text-pretty text-muted-foreground">
          {children}
        </p>
        {link ? (
          <Link
            href={link.href}
            className="inline-flex w-fit items-center gap-1 text-sm font-medium hover:underline"
          >
            {link.label}
            <ArrowRightIcon aria-hidden className="size-3.5" />
          </Link>
        ) : null}
      </div>
    </div>
  );
}

/** A row of four links under a demo, closed in one bordered grid. */
export function ChapterLinks({
  items,
}: {
  items: { label: string; meta: string; href: string }[];
}) {
  return (
    <InView threshold={0.5}>
      <ul
        className={cn(
          closedGridClassName,
          "mt-4 sm:grid-cols-2 lg:grid-cols-4",
        )}
      >
        {items.map((item, index) => (
          <li
            key={item.label}
            className="lp-rise bg-background"
            style={delay(index * 0.08)}
          >
            <Link
              href={item.href}
              className="group/link lp-cell flex items-center justify-between gap-3 px-5 py-4 text-sm"
            >
              <span>{item.label}</span>
              <span className="flex items-center gap-1 text-xs text-muted-foreground transition-colors group-hover/link:text-foreground">
                {item.meta}
                <ArrowRightIcon
                  aria-hidden
                  className="size-3 transition-transform group-hover/link:translate-x-0.5"
                />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </InView>
  );
}
