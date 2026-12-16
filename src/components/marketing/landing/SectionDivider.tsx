import { cn } from "@/lib/utils";

/**
 * The line between two chapters: a full-width hairline with a small ring on
 * each end, like the corners of a drawing sheet.
 */
export function SectionDivider({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("relative h-px w-full bg-border", className)}
    >
      <span className="absolute top-1/2 left-0 size-2 -translate-y-1/2 rounded-full border border-border bg-background" />
      <span className="absolute top-1/2 right-0 size-2 -translate-y-1/2 rounded-full border border-border bg-background" />
    </div>
  );
}
