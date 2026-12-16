import type { Metadata } from "next"

import { NotFoundContent } from "@/components/NotFoundContent"

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you were looking for couldn’t be found.",
}

/** Inside this group's layout, which already draws the header and footer. */
export default function NotFound() {
  return <NotFoundContent main />
}
