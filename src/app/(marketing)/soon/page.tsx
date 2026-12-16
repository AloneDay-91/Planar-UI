import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { ComingSoon } from "@/components/marketing/ComingSoon"
import { IS_SOON_MODE } from "@/lib/site-mode"

export const metadata: Metadata = {
  title: "Coming soon",
  robots: { index: false, follow: false },
}

const PAGES = {
  blocks: {
    name: "Blocks",
    description: "Full pages and screens to copy into your app are on their way.",
  },
  pricing: {
    name: "Pricing",
    description: "Plans and licenses will be announced soon.",
  },
  mcp: {
    name: "MCP",
    description: "The Planar MCP server for your AI agents is coming soon.",
  },
} as const

/**
 * Where Blocks, Pricing and MCP land while NEXT_PUBLIC_SOON_MODE is on. It lives
 * in the marketing group so it has the site header and footer.
 */
export default async function SoonPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>
}) {
  if (!IS_SOON_MODE) notFound()

  const { page } = await searchParams
  const entry = PAGES[page as keyof typeof PAGES] ?? PAGES.blocks

  return (
    <main id="content" className="flex w-full flex-1">
      <ComingSoon name={entry.name} description={entry.description} />
    </main>
  )
}
