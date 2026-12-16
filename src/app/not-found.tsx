import type { Metadata } from "next"

import { NotFoundContent } from "@/components/NotFoundContent"
import { UpdateBanner } from "@/components/UpdateBanner"
import { Footer } from "@/components/docs/Footer"
import { MarketingMobileNav } from "@/components/marketing/MarketingMobileNav"
import { MarketingNav } from "@/components/marketing/MarketingNav"
import { Container } from "@/components/ui/Container"

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you were looking for couldn’t be found.",
}

/**
 * The 404 for URLs no route matches: it renders under the root layout only, so
 * it brings the marketing header and footer itself. A notFound() thrown from a
 * page uses the group's own not-found, which sits inside that group's layout.
 */
export default function NotFound() {
  return (
    <div className="relative flex min-h-dvh w-full flex-col bg-background">
      <UpdateBanner />
      <MarketingNav />
      <div className="flex min-h-0 flex-1 flex-col overflow-x-clip">
        <Container size="lg" padding="wide">
          <MarketingMobileNav />
        </Container>
        <NotFoundContent main />
        <Footer />
      </div>
    </div>
  )
}
