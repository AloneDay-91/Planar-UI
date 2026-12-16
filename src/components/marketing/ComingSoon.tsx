import Link from "next/link"
import { ArrowLeftIcon, ClockIcon } from "lucide-react"

import { Badge } from "@/components/ui/Badge"
import { buttonVariants } from "@/components/ui/button-variants"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/Empty"

/** The screen an unfinished page shows while NEXT_PUBLIC_SOON_MODE is on. */
export function ComingSoon({
  name,
  description,
}: {
  name: string
  description: string
}) {
  return (
    <div className="flex min-h-[60vh] w-full flex-1 items-center justify-center px-6 py-24">
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <ClockIcon />
          </EmptyMedia>
          <Badge variant="secondary">Soon</Badge>
          <EmptyTitle>{name} is coming soon</EmptyTitle>
          <EmptyDescription>{description}</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Link href="/docs/components" className={buttonVariants({ variant: "outline" })}>
            <ArrowLeftIcon data-icon="inline-start" />
            Browse components
          </Link>
        </EmptyContent>
      </Empty>
    </div>
  )
}
