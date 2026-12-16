/**
 * When NEXT_PUBLIC_SOON_MODE is "true" or "1", the unfinished pages (Blocks,
 * Pricing, MCP) show a "Soon" screen, and sign-in is turned off with the rest
 * of the commercial side (see IS_DEV_MODE).
 */
export const IS_SOON_MODE =
  process.env.NEXT_PUBLIC_SOON_MODE === "true" ||
  process.env.NEXT_PUBLIC_SOON_MODE === "1"

/**
 * When NEXT_PUBLIC_DEV_MODE is "true" or "1", authentication, pricing, and
 * commercial Pro blocks are hidden and disabled so the site runs in free-only mode.
 * Soon mode implies it.
 */
export const IS_DEV_MODE =
  IS_SOON_MODE ||
  process.env.NEXT_PUBLIC_DEV_MODE === "true" ||
  process.env.NEXT_PUBLIC_DEV_MODE === "1"

export function isDevMode(): boolean {
  return IS_DEV_MODE
}
