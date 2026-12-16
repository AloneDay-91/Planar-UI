import Link from "next/link"

import { PricingCards } from "@/components/pricing/PricingCards";
import { PricingFaq } from "@/components/pricing/PricingFaq";
import { buttonVariants } from "@/components/ui/button-variants"
import { getPricingState } from "@/lib/pricing-state";

/** The three pricing cards, a link to the full comparison, and the FAQ, with the visitor's plan resolved. */
export async function LandingPricing() {
  const { isAuthenticated, activePlan, checkoutReady } =
    await getPricingState();

  return (
    <>
      <div className="mx-auto w-full max-w-5xl">
        <PricingCards
          isAuthenticated={isAuthenticated}
          activePlan={activePlan}
          checkoutReady={checkoutReady}
          showCompare={false}
        />
        <div className="mt-8 flex justify-center">
          <Link
            href="/pricing"
            className={buttonVariants({ variant: "outline", size: "lg" })}
          >
            Compare all plans
          </Link>
        </div>
      </div>
      <div className="mt-20 md:mt-28">
        <PricingFaq />
      </div>
    </>
  );
}
