"use client"

import * as React from "react"
import { ChevronDownIcon, FileCode2Icon, TerminalIcon } from "lucide-react"
import { highlight } from "sugar-high"
import { lang as resolveLanguage } from "sugar-high/lang"

import { Button } from "@/components/ui/Button"
import { CopyButton } from "@/components/ui/CopyButton"
import { cn } from "@/lib/utils"

/**
 * sugar-high colors tokens through `--sh-*` variables. Setting them on the
 * root maps them to the status inks, so the palette follows the theme and
 * dark mode with no extra CSS.
 */
const palette = cn(
  "[--sh-identifier:var(--foreground)] [--sh-jsxliterals:var(--foreground)]",
  "[--sh-keyword:var(--crimson-ink)] [--sh-string:var(--jade-ink)]",
  "[--sh-class:var(--orange-ink)] [--sh-entity:var(--indigo-ink)]",
  "[--sh-property:var(--cyan-ink)] [--sh-sign:var(--muted-foreground)]",
  "[--sh-comment:var(--muted-foreground)] [&_[class*=token--comment]]:italic"
)

const SHELL_LANGUAGES = new Set(["shell", "powershell"])

/** Language from the prop, else from the title's extension ("planar.json"). */
function detectLanguage(language?: string, title?: React.ReactNode) {
  const name =
    language ??
    (typeof title === "string" && title.includes(".")
      ? title.slice(title.lastIndexOf(".") + 1).toLowerCase()
      : undefined)
  const id = name ? resolveLanguage(name) : undefined
  return { id, name }
}

/**
 * Code on a muted frame with a header for the file name, the language and a
 * copy button. Highlighting is built in (sugar-high) for the language, given
 * or read from the title's extension. Pass nodes as children to use another
 * highlighter. `code` is always what the copy button copies.
 */
function CodeBlock({
  className,
  code,
  title,
  language,
  lineNumbers = false,
  highlightLines,
  wrap = false,
  maxHeight,
  copyable = true,
  collapseAfter,
  actions,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  code: string
  /** File name or label in the header. */
  title?: React.ReactNode
  /** Language to highlight, as a name, alias or extension: "tsx", "json", "bash". "plaintext" turns highlighting off. */
  language?: string
  lineNumbers?: boolean
  /** 1-based line numbers to mark, such as [2, 3]. */
  highlightLines?: number[]
  /** Wrap long lines instead of scrolling sideways. */
  wrap?: boolean
  /** Any CSS length. The body scrolls past it. */
  maxHeight?: string
  copyable?: boolean
  /** Fold the body past this many lines, with a button to show the rest. */
  collapseAfter?: number
  /** Extra header buttons, placed before the copy button. */
  actions?: React.ReactNode
}) {
  const { id: resolved, name: languageName } = detectLanguage(language, title)
  const source = code.replace(/\n$/, "")
  const lines = React.useMemo(() => {
    if (!resolved || resolved === "plaintext") return null
    return highlight(source, { lang: resolved }).split("\n")
  }, [source, resolved])
  const plainLines = source.split("\n")
  const marked = new Set(highlightLines)
  const label = title ?? (language && !resolved ? language : undefined)
  const Icon = resolved && SHELL_LANGUAGES.has(resolved) ? TerminalIcon : FileCode2Icon
  const showHeader = Boolean(label || resolved || copyable || actions)
  const [expanded, setExpanded] = React.useState(false)
  const collapsible = collapseAfter !== undefined && plainLines.length > collapseAfter + 2
  const collapsed = collapsible && !expanded
  const hiddenLines = plainLines.length - (collapseAfter ?? 0)
  const bodyStyle: React.CSSProperties = {}
  if (collapsed) bodyStyle.maxHeight = `calc(${collapseAfter} * 1.25rem + 1.5rem)`
  else if (maxHeight) bodyStyle.maxHeight = maxHeight

  return (
    <div
      data-slot="code-block"
      data-language={resolved}
      className={cn(
        "flex flex-col overflow-hidden rounded-2xl border border-border bg-card p-1 text-xs",
        palette,
        className
      )}
      {...props}
    >
      {showHeader ? (
        <div
          data-slot="code-block-header"
          className="flex h-8 shrink-0 items-center gap-2 ps-2.5 pe-0.5"
        >
          {label ? (
            <>
              <Icon aria-hidden className="size-3.5 shrink-0 text-muted-foreground" />
              <span className="min-w-0 truncate text-xs font-medium text-foreground/80">{label}</span>
            </>
          ) : null}
          <span className="ms-auto flex items-center gap-1">
            {resolved && resolved !== "plaintext" ? (
              <span
                data-slot="code-block-language"
                className="px-1 text-[11px] font-medium tracking-wide text-muted-foreground uppercase"
              >
                {languageName}
              </span>
            ) : null}
            {actions}
            {copyable ? <CopyButton value={code} size="icon-xs" label="Copy code" /> : null}
          </span>
        </div>
      ) : null}
      <div className="relative flex min-h-0 flex-col">
        <pre
          data-slot="code-block-body"
          data-collapsed={collapsed ? "" : undefined}
          tabIndex={0}
          className={cn(
            "m-0 min-h-0 overflow-auto rounded-xl bg-background py-3 font-mono text-[12px] leading-5 text-foreground ring-1 ring-border outline-none [tab-size:2] focus-visible:ring-3 focus-visible:ring-ring/30",
            wrap ? "whitespace-pre-wrap break-words" : "whitespace-pre",
            collapsed && "overflow-hidden"
          )}
          style={bodyStyle}
        >
          {children ? (
            <div className="px-3">{children}</div>
          ) : (
            <code
              className={cn(
                "grid",
                wrap ? "w-full" : "w-max min-w-full",
                collapsed && "[mask-image:linear-gradient(to_bottom,black_35%,transparent_85%)]"
              )}
            >
              {plainLines.map((line, index) => {
                const html = lines?.[index]
                return (
                  <span
                    key={index}
                    data-slot="code-block-line"
                    data-highlighted={marked.has(index + 1) ? "" : undefined}
                    className="flex min-h-5 pe-3 data-highlighted:bg-primary/[0.06] data-highlighted:shadow-[inset_2px_0_0_var(--primary)]"
                  >
                    {lineNumbers ? (
                      <span
                        aria-hidden
                        className="w-[calc(var(--digits)*1ch+1.5rem)] shrink-0 ps-3 pe-3 text-end text-muted-foreground/50 tabular-nums select-none"
                        style={{ "--digits": String(plainLines.length).length } as React.CSSProperties}
                      >
                        {index + 1}
                      </span>
                    ) : (
                      <span aria-hidden className="w-3 shrink-0" />
                    )}
                    {html ? (
                      <span className="min-w-0" dangerouslySetInnerHTML={{ __html: html || " " }} />
                    ) : (
                      <span className="min-w-0">{line || " "}</span>
                    )}
                  </span>
                )
              })}
            </code>
          )}
        </pre>
        {collapsed ? (
          <Button
            variant="outline"
            size="xs"
            className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-background"
            onClick={() => setExpanded(true)}
          >
            Show {hiddenLines} more lines
            <ChevronDownIcon data-icon="inline-end" />
          </Button>
        ) : null}
      </div>
      {collapsible && expanded ? (
        <div className="flex h-8 shrink-0 items-center justify-center">
          <Button variant="ghost" size="xs" className="text-muted-foreground" onClick={() => setExpanded(false)}>
            Show less
            <ChevronDownIcon data-icon="inline-end" className="rotate-180" />
          </Button>
        </div>
      ) : null}
    </div>
  )
}

export { CodeBlock }
