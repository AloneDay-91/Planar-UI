import { getServerSession } from "@/lib/auth"
import {
  getPolarCheckoutProducts,
  getProEntitlement,
  isEntitlementActive,
  isPolarConfigured,
  PRO_SLUGS,
} from "@/lib/polar"

/** What PricingCards needs to know about the visitor and the Polar setup. */
export async function getPricingState() {
  const session = await getServerSession()
  const entitlement = session?.user
    ? await getProEntitlement(session.user.id)
    : null
  const activePlan = isEntitlementActive(entitlement)
    ? (entitlement?.plan ?? null)
    : null
  const configuredSlugs = isPolarConfigured()
    ? getPolarCheckoutProducts().map((product) => product.slug)
    : []

  return {
    isAuthenticated: Boolean(session?.user),
    activePlan,
    checkoutReady: {
      subscription: configuredSlugs.includes(PRO_SLUGS.subscription),
      lifetime: configuredSlugs.includes(PRO_SLUGS.lifetime),
    },
  }
}
