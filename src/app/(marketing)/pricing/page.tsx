import type { Metadata } from "next"
import Link from "next/link"
import { notFound, redirect } from "next/navigation"
import { ArrowRightIcon } from "lucide-react"

import { PricingCards } from "@/components/pricing/PricingCards"
import { PricingFaq } from "@/components/pricing/PricingFaq"
import { buttonVariants } from "@/components/ui/button-variants"
import { Separator } from "@/components/ui/Separator"
import { getPricingState } from "@/lib/pricing-state"
import { BLOCKS_URL, LANDING_MAX_WIDTH } from "@/lib/site"
import { IS_DEV_MODE, IS_SOON_MODE } from "@/lib/site-mode"
import { cn } from "@/lib/utils"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple plans for Planar UI: MIT core components free forever, plus Pro blocks via monthly subscription or one-time lifetime license.",
}

const container = cn("mx-auto w-full px-6 md:px-12", LANDING_MAX_WIDTH)

export default async function PricingPage() {
  if (IS_SOON_MODE) redirect("/soon?page=pricing")

  if (IS_DEV_MODE) {
    notFound()
  }

  const { isAuthenticated, activePlan, checkoutReady } = await getPricingState()

  return (
    <main id="content" className="w-full flex-1">
      <section className="pt-12 pb-16 md:pt-20 md:pb-24">
        <div className={container}>
          <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
            <h1 className="font-heading text-[1.75rem] leading-[1.15] font-normal tracking-[-0.025em] text-balance md:text-[2.25rem] lg:text-[2.625rem]">
              Simple plans for every project
            </h1>
            <p className="mt-4 max-w-lg text-sm text-pretty text-muted-foreground md:text-base">
              Free under MIT for the core library. Upgrade to Pro for commercial
              blocks and private CLI access.
            </p>
          </div>

          <div className="mx-auto mt-12 w-full max-w-5xl md:mt-16">
            <PricingCards
              isAuthenticated={isAuthenticated}
              activePlan={activePlan}
              checkoutReady={checkoutReady}
            />
          </div>
        </div>
      </section>

      <div className={container}>
        <Separator />
      </div>

      <section className="py-16 md:py-24">
        <div className={container}>
          <PricingFaq />
        </div>
      </section>

      <div className={container}>
        <Separator />
      </div>

      <section
        className={cn(
          container,
          "flex flex-col items-center gap-6 py-24 text-center md:py-32"
        )}
      >
        <h2 className="max-w-2xl font-heading text-3xl leading-[1.15] font-normal tracking-[-0.025em] text-balance md:text-[2.5rem]">
          Start with Core.
        </h2>
        <p className="max-w-md text-base text-balance text-muted-foreground">
          Try the MIT components in your repo, or preview Pro blocks before
          upgrading.
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          <Link
            href="/docs/components"
            className={cn(buttonVariants({ size: "lg", variant: "secondary" }))}
          >
            Browse components
            <ArrowRightIcon data-icon="inline-end" />
          </Link>
          <a
            href={BLOCKS_URL}
            className={cn(buttonVariants({ size: "lg", variant: "secondary" }))}
          >
            Preview blocks
          </a>
        </div>
      </section>
    </main>
  )
}
