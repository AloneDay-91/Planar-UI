"use client"

import * as React from "react"
import { Maximize2Icon } from "lucide-react"

import { Button } from "@/components/ui/Button"
import { CodeBlock as CodeBlockBase } from "@/components/ui/CodeBlock"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/Dialog"

const COLLAPSE_AFTER_LINES = 16

interface CodeBlockProps {
  code: string
  language?: string
  filename?: string
}

/**
 * Code in the docs: the design system's CodeBlock, folded past 16 lines,
 * with a button that opens the whole file in a dialog.
 */
export function CodeBlock({ code, language = "tsx", filename }: CodeBlockProps) {
  const [open, setOpen] = React.useState(false)
  const source = code.trimEnd()
  const long = source.split("\n").length > COLLAPSE_AFTER_LINES + 2
  const title = filename ?? (language === "bash" || language === "sh" ? "Terminal" : undefined)

  return (
    <>
      <CodeBlockBase
        code={source}
        title={title}
        language={language}
        collapseAfter={COLLAPSE_AFTER_LINES}
        actions={
          long ? (
            <Button variant="ghost" size="icon-xs" onClick={() => setOpen(true)} aria-label="Open larger">
              <Maximize2Icon />
            </Button>
          ) : null
        }
      />

      {long ? (
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent
            showClose={false}
            className="w-full max-w-[calc(100%-2rem)] gap-0 overflow-hidden p-0 sm:max-w-4xl"
          >
            <DialogTitle className="sr-only">{title ?? language}</DialogTitle>
            <CodeBlockBase
              code={source}
              title={title}
              language={language}
              lineNumbers
              maxHeight="min(80dvh, 48rem)"
              className="rounded-[inherit] border-0 [&_[data-slot=code-block-body]]:text-[13px]"
            />
          </DialogContent>
        </Dialog>
      ) : null}
    </>
  )
}
