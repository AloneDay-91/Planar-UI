import Link from "next/link"

import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@/components/ui/Accordion"
import { GITHUB_URL } from "@/lib/site"

export const PRICING_FAQ_GROUPS = [
  {
    title: "Licensing",
    items: [
      {
        q: "What stays MIT and open source?",
        a: "Every base component, the React & Vue registries, the public CLI, and the theme customizer remain free and MIT licensed forever.",
      },
      {
        q: "What does the Pro commercial license cover?",
        a: "Pro blocks and private registry items can be used in unlimited personal, SaaS, and client projects. You may not resell or redistribute them as a competing UI kit.",
      },
    ],
  },
  {
    title: "Billing",
    items: [
      {
        q: "How are VAT and invoices handled?",
        a: "Polar.sh acts as Merchant of Record, calculates local VAT automatically at checkout, and provides compliant invoices anytime in your billing portal.",
      },
      {
        q: "Can I cancel my monthly subscription anytime?",
        a: "Yes. Cancel in one click from the Polar billing portal in /account. You keep access until the end of your current billing period, and any code already copied into your repo stays yours.",
      },
    ],
  },
  {
    title: "CLI",
    items: [
      {
        q: "How does the CLI work with Pro?",
        a: "Copy your license key from /account, run npx @aloneday/planarui login, and install any Pro block with npx @aloneday/planarui add pro/<name>.",
      },
    ],
  },
]

/** The pricing questions, shared by /pricing and the landing page. */
export function PricingFaq() {
  return (
    <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-20">
      <div className="flex flex-col gap-3 lg:sticky lg:top-28 lg:self-start">
        <h2 className="font-heading text-2xl leading-tight font-normal tracking-[-0.02em] md:text-[1.875rem]">
          FAQs
        </h2>
        <p className="text-sm text-muted-foreground">Your questions answered</p>
        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
          Can&apos;t find what you&apos;re looking for? Open a discussion with
          the{" "}
          <Link
            href={`${GITHUB_URL}/issues`}
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            support team
          </Link>
          .
        </p>
      </div>

      <div className="flex flex-col gap-10">
        {PRICING_FAQ_GROUPS.map((group) => (
          <section key={group.title} className="flex flex-col gap-2">
            <h3 className="font-heading text-base font-medium tracking-tight">
              {group.title}
            </h3>
            <Accordion>
              {group.items.map((item) => (
                <AccordionItem key={item.q} value={item.q}>
                  <AccordionTrigger>{item.q}</AccordionTrigger>
                  <AccordionPanel>{item.a}</AccordionPanel>
                </AccordionItem>
              ))}
            </Accordion>
          </section>
        ))}
      </div>
    </div>
  )
}
