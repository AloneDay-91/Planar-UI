"use client";

import * as React from "react";
import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";

import { Logo } from "@/components/Logo";
import { CodeBlock } from "@/components/docs/CodeBlock";
import {
  FrameworkMark,
  type FrameworkMarkId,
} from "@/components/marketing/FrameworkMarks";
import { InView } from "@/components/marketing/landing/InView";
import { delay } from "@/components/marketing/landing/motion";
import {
  Tabs,
  TabsIndicator,
  TabsList,
  TabsPanel,
  TabsPanels,
  TabsTab,
} from "@/components/ui/Tabs";
import { SITE_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

type Stack = {
  id: string;
  name: string;
  mark: FrameworkMarkId | "planar";
  href: string;
  filename?: string;
  language: string;
  code: string;
};

const CLI = "npx @aloneday/planarui@latest";

/** Same snippets as the framework guides, one per stack. */
const stacks: Stack[] = [
  {
    id: "next",
    name: "Next.js",
    mark: "next",
    href: "/docs/frameworks/nextjs",
    language: "bash",
    code: `npx create-next-app@latest my-app --typescript --tailwind --app
cd my-app
${CLI} init
${CLI} add button dialog`,
  },
  {
    id: "vite",
    name: "Vite",
    mark: "vite",
    href: "/docs/frameworks/vite",
    language: "bash",
    code: `npm create vite@latest my-app -- --template react-ts
cd my-app
${CLI} init
${CLI} add button dialog`,
  },
  {
    id: "react-router",
    name: "React Router",
    mark: "react-router",
    href: "/docs/frameworks/react-router",
    filename: "planar.json",
    language: "json",
    code: `{
  "aliases": { "ui": "~/components/ui", "lib": "~/lib" },
  "paths": { "ui": "app/components/ui", "lib": "app/lib" }
}`,
  },
  {
    id: "tanstack",
    name: "TanStack",
    mark: "tanstack",
    href: "/docs/frameworks/tanstack-start",
    filename: "planar.json",
    language: "json",
    code: `{
  "aliases": { "ui": "~/components/ui", "lib": "~/lib" },
  "paths": { "ui": "src/components/ui", "lib": "src/lib" }
}`,
  },
  {
    id: "astro",
    name: "Astro",
    mark: "astro",
    href: "/docs/frameworks/astro",
    language: "bash",
    code: `npx astro add react
${CLI} init
${CLI} add button`,
  },
  {
    id: "vue",
    name: "Vue",
    mark: "vue",
    href: "/docs/frameworks/vue-vite",
    language: "bash",
    code: `npm create vue@latest my-app -- --typescript
cd my-app
${CLI} init
${CLI} add button dialog`,
  },
  {
    id: "mcp",
    name: "MCP",
    mark: "planar",
    href: "/docs/mcp",
    filename: ".mcp.json",
    language: "json",
    code: `{
  "mcpServers": {
    "planarui": {
      "url": "${SITE_URL}/api/mcp",
      "headers": {
        "Authorization": "Bearer <YOUR_POLAR_LICENSE_KEY>"
      }
    }
  }
}`,
  },
];

const TSX_USAGE = `import { Button } from "@/components/ui/Button"

export default function Page() {
  return <Button>Upgrade to Pro</Button>
}`;

const VUE_USAGE = `<script setup lang="ts">
import { Button } from "@/components/ui/button"
</script>

<template>
  <Button>Upgrade to Pro</Button>
</template>`;

/** The snippet that uses what add just copied. MCP has none. */
function usageFor(id: string) {
  if (id === "mcp") return null;
  if (id === "vue") return { code: VUE_USAGE, language: "html", filename: "App.vue" };
  return { code: TSX_USAGE, language: "tsx", filename: "page.tsx" };
}

/** A workspace frame: stack tabs on top, the setup and its usage side by side. */
export function InstallSwitcher() {
  const [current, setCurrent] = React.useState(stacks[0].id);

  return (
    <InView threshold={0.2}>
      <div
        className="lp-rise overflow-hidden rounded-[min(var(--radius-4xl),24px)] border border-border bg-background"
        style={delay(0)}
      >
        <Tabs value={current} onValueChange={(value) => setCurrent(String(value))} className="gap-0">
          <div className="overflow-x-auto px-3">
            <TabsList variant="line" className="w-max border-b-0">
              <TabsIndicator />
              {stacks.map((item) => (
                <TabsTab key={item.id} value={item.id} className="gap-2 px-3 text-sm">
                  {item.mark === "planar" ? (
                    <Logo className="size-4" />
                  ) : (
                    <FrameworkMark id={item.mark} className="size-4" />
                  )}
                  {item.name}
                </TabsTab>
              ))}
            </TabsList>
          </div>
          <div className="h-px bg-border" />

          <TabsPanels>
            {stacks.map((stack) => {
              const usage = usageFor(stack.id);
              return (
                <TabsPanel key={stack.id} value={stack.id} className="outline-none">
                  <div
                    className={cn(
                      "grid divide-border",
                      usage && "md:grid-cols-2 md:divide-x",
                    )}
                  >
                    <div className="flex flex-col gap-3 p-6">
                      <span className="text-xs font-medium text-muted-foreground">
                        {stack.id === "mcp" ? "Connect your agent" : "Set up"}
                      </span>
                      <CodeBlock
                        code={stack.code}
                        language={stack.language}
                        filename={stack.filename ?? "Terminal"}
                      />
                    </div>
                    {usage ? (
                      <div className="flex flex-col gap-3 border-t border-border p-6 md:border-t-0">
                        <span className="text-xs font-medium text-muted-foreground">
                          Use it
                        </span>
                        <CodeBlock
                          code={usage.code}
                          language={usage.language}
                          filename={usage.filename}
                        />
                      </div>
                    ) : null}
                  </div>
                  <div className="flex items-center justify-between gap-4 border-t border-border px-6 py-3 text-sm">
                    <p className="text-muted-foreground">
                      Init writes the tokens. Add copies the source into your repo.
                    </p>
                    <Link
                      href={stack.href}
                      className="inline-flex shrink-0 items-center gap-1 font-medium hover:underline"
                    >
                      {stack.name === "MCP" ? "Set up MCP" : `${stack.name} guide`}
                      <ArrowRightIcon aria-hidden className="size-3.5" />
                    </Link>
                  </div>
                </TabsPanel>
              );
            })}
          </TabsPanels>
        </Tabs>
      </div>
    </InView>
  );
}
