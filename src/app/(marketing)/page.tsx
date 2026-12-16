import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import { preload } from "react-dom";
import { Suspense, type ReactNode } from "react";

import { CopyCommand } from "@/components/marketing/CopyCommand";
import { FrameworkMark } from "@/components/marketing/FrameworkMarks";
import { HeroProduct } from "@/components/marketing/HeroProduct";
import { PaintBackdrop } from "@/components/marketing/PaintBackdrop";
import { StackMark } from "@/components/marketing/StackMarks";
import { AgentWindows } from "@/components/marketing/landing/AgentWindows";
import {
  Chapter,
  ChapterLinks,
  chapterTitleClassName,
} from "@/components/marketing/landing/Chapter";
import { BlocksStage } from "@/components/marketing/landing/BlocksStage";
import { InstallSwitcher } from "@/components/marketing/landing/InstallSwitcher";
import { LandingPricing } from "@/components/marketing/landing/LandingPricing";
import { LandingStats } from "@/components/marketing/landing/LandingStats";
import { PillarFigures } from "@/components/marketing/landing/PillarFigures";
import { SectionDivider } from "@/components/marketing/landing/SectionDivider";
import { ProductStage } from "@/components/marketing/landing/ProductStage";
import { ThemePlayground } from "@/components/marketing/landing/ThemePlayground";
import { buttonVariants } from "@/components/ui/button-variants";
import {
  componentGroups,
  componentItems,
  extendedComponentGroups,
} from "@/lib/docs-nav";
import { MCP_TOOLS } from "@/lib/mcp-server";
import {
  FRAMEWORKS,
  HERO_BACKGROUND,
  LANDING_MAX_WIDTH,
  STACK,
} from "@/lib/site";
import { IS_DEV_MODE } from "@/lib/site-mode";
import { cn } from "@/lib/utils";

const container = cn("mx-auto w-full px-6 md:px-12", LANDING_MAX_WIDTH);

const marks: { key: string; label: string; icon: ReactNode }[] = [
  ...STACK.map((item) => ({
    key: item.id,
    label: item.label,
    icon: <StackMark id={item.id} className="size-7" />,
  })),
  ...FRAMEWORKS.map((item) => ({
    key: item.id,
    label: item.name,
    icon: <FrameworkMark id={item.id} className="size-7" />,
  })),
  { key: "vue", label: "Vue", icon: <FrameworkMark id="vue" className="size-7" /> },
];

const allGroups = [...componentGroups, ...extendedComponentGroups];

/** One link per family, counted from the docs nav so it cannot drift. */
function family(label: string, titles: string[]) {
  const groups = allGroups.filter((group) => titles.includes(group.title));
  return {
    label,
    meta: String(groups.reduce((sum, group) => sum + group.items.length, 0)),
    href: groups.find((group) => group.href)?.href ?? "/docs/components",
  };
}

const families = [
  family("Forms and inputs", ["Forms", "Forms & Inputs"]),
  family("Overlays", ["Overlays"]),
  family("Data and charts", ["Data", "Data & Visualization"]),
  family("AI and agents", ["AI"]),
];

const mcpTools = MCP_TOOLS.filter((tool) =>
  [
    "list_components",
    "get_component",
    "get_install_guide",
    "get_theme_preset",
  ].includes(tool.name),
).map((tool) => ({ label: tool.name, meta: "Tool", href: "/docs/mcp" }));

/** Between two groups of chapters: a drawing-sheet rule with room on both sides. */
function Hairline() {
  return (
    <div className={cn(container, "py-12 md:py-16")}>
      <SectionDivider />
    </div>
  );
}

export default function Home() {
  preload(HERO_BACKGROUND, { as: "image", fetchPriority: "low" });

  return (
    <main id="content" className="w-full flex-1">
      <section className="pt-12 md:pt-20">
        <div className={container}>
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
            <h1 className="max-w-4xl font-heading text-[1.75rem] leading-[1.15] font-normal tracking-[-0.02em] text-balance md:text-[2.125rem] lg:text-[2.5rem]">
              The design system your repo owns.
            </h1>
            <div className="flex flex-col gap-6">
              <p className="text-base text-pretty text-muted-foreground md:text-lg">
                {componentItems.length} React and Vue components on Base UI and
                Tailwind 4. The CLI copies the source into your project, so a
                change is a commit, not a dependency bump.
              </p>
              <div className="flex w-full flex-col items-stretch gap-2.5 sm:w-auto sm:flex-row sm:items-center">
                <CopyCommand />
                <Link
                  href="/docs/components"
                  className={cn(
                    buttonVariants({ variant: "secondary", size: "lg" }),
                    "w-full sm:w-auto",
                  )}
                >
                  Browse components
                  <ArrowRightIcon data-icon="inline-end" />
                </Link>
              </div>
            </div>
          </div>

          <div
            className="mt-12 w-full max-h-[34rem] overflow-hidden md:mt-16 md:max-h-[40rem]"
            style={{
              WebkitMaskImage:
                "linear-gradient(180deg, #000 40%, transparent 92%)",
              maskImage: "linear-gradient(180deg, #000 40%, transparent 92%)",
            }}
          >
            <div className="relative overflow-hidden rounded-t-2xl border border-b-0 border-border px-3 pt-4 sm:px-6 sm:pt-8 lg:px-10 lg:pt-10">
              <PaintBackdrop />
              <div className="relative">
                <HeroProduct fade={false} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Built with" className={cn(container, "pt-4")}>
        <div
          className="overflow-hidden"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent, #000 12%, #000 88%, transparent)",
            maskImage:
              "linear-gradient(to right, transparent, #000 12%, #000 88%, transparent)",
          }}
        >
          <ul className="landing-marquee flex w-max">
            {[...marks, ...marks].map((mark, index) => (
              <li
                key={`${mark.key}-${index}`}
                aria-hidden={index >= marks.length ? true : undefined}
                className="flex items-center gap-2.5 pr-14 text-muted-foreground"
              >
                {mark.icon}
                <span className="font-mono text-base font-medium tracking-tight whitespace-nowrap">
                  {mark.label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={cn(container, "py-12 md:py-16")}>
        <p className="reveal font-heading text-xl leading-snug font-normal tracking-[-0.015em] text-balance md:text-[1.75rem] md:leading-[1.38]">
          A component library you copy, not install.{" "}
          <span className="text-muted-foreground">
            Planar writes plain TypeScript into your repo, styled by one token
            sheet, so the system bends to the product instead of the other way
            round.
          </span>
        </p>
        <PillarFigures />
      </section>

      <section className={cn(container, "scroll-mt-28 py-12 md:py-16")}>
        <Chapter
          id="components"
          title="Built for product screens"
          link={{ href: "/docs/components", label: "Browse the catalog" }}
        >
          Tables that sort, menus that trap focus, callouts for every status,
          empty states that explain. Every component ships with its loading,
          error and disabled states already designed.
        </Chapter>
        <ProductStage />
        <ChapterLinks items={families} />
      </section>

      <section className={cn(container, "py-12 md:py-16")}>
        <Chapter
          title="Whole screens, ready to copy"
          link={{ href: "/blocks", label: "Browse the blocks" }}
        >
          Blocks stack the catalog into pages: dashboards, settings, sign-in,
          billing. The free ones are MIT; the Pro blocks install through the
          same CLI.
        </Chapter>
        <BlocksStage />
      </section>

      <Hairline />

      <section className={cn(container, "py-12 md:py-16")}>
        <Chapter
          title="Your agent already knows Planar"
          link={{ href: "/docs/mcp", label: "Set up MCP" }}
        >
          Connect the remote MCP server once. Claude Code, Cursor and Codex
          read the real source and props, then run the same CLI you would. No
          hallucinated APIs.
        </Chapter>
        <AgentWindows />
        <ChapterLinks items={mcpTools} />
      </section>

      <section
        id="install"
        className={cn(container, "scroll-mt-28 py-12 md:py-16")}
      >
        <Chapter
          title="Running in your app this morning"
          link={{ href: "/docs/installation", label: "Installation guide" }}
        >
          Pick the stack. Init writes planar.json, the tokens and cn(); add
          copies the component and its dependencies.
        </Chapter>
        <InstallSwitcher />
      </section>

      <Hairline />

      <section className={cn(container, "py-12 md:py-16")}>
        <Chapter
          title="One sheet, every screen"
          link={{ href: "/customize", label: "Open Customize" }}
        >
          Colours, radius and type live in one token sheet. Change a value and
          Button, Dialog and Data Table follow, in light and dark.
        </Chapter>
        <ThemePlayground />
      </section>

      <section className={cn(container, "py-8 md:py-10")}>
        <LandingStats />
      </section>

      <Hairline />

      {IS_DEV_MODE ? null : (
        <section
          id="pricing"
          className={cn(container, "scroll-mt-28 py-12 md:py-16")}
        >
          <div className="mx-auto mb-12 flex max-w-2xl flex-col items-center text-center md:mb-16">
            <h2 className={chapterTitleClassName}>
              Simple plans for every project
            </h2>
            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-pretty text-muted-foreground">
              Free under MIT for the core library. Upgrade to Pro for
              commercial blocks and private CLI access.
            </p>
          </div>
          <Suspense fallback={<div className="min-h-[36rem]" />}>
            <LandingPricing />
          </Suspense>
        </section>
      )}

      <Hairline />

      <section
        className={cn(
          container,
          "flex flex-col items-center gap-7 py-24 text-center md:py-36",
        )}
      >
        <h2 className="max-w-2xl font-heading text-3xl leading-[1.15] font-normal tracking-[-0.025em] text-balance md:text-[2.5rem]">
          Start with Button.
        </h2>
        <p className="max-w-md text-base text-balance text-muted-foreground">
          Init writes the tokens. Add copies the first component. The rest of
          the catalog is there when the screen needs it.
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          <Link
            href="/docs/installation"
            className={cn(buttonVariants({ size: "lg" }))}
          >
            Installation
            <ArrowRightIcon data-icon="inline-end" />
          </Link>
          <Link
            href="/docs/components"
            className={cn(buttonVariants({ size: "lg", variant: "secondary" }))}
          >
            Browse components
          </Link>
        </div>
      </section>
    </main>
  );
}
