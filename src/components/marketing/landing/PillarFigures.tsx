import { EllipsisVerticalIcon, WalletIcon } from "lucide-react";

import { Bleed } from "@/components/marketing/landing/Bleed";
import { InView } from "@/components/marketing/landing/InView";
import {
  closedGridClassName,
  delay,
} from "@/components/marketing/landing/motion";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  Card,
  CardAction,
  CardHeader,
  CardPanel,
  CardTitle,
} from "@/components/ui/Card";
import { CodeBlock } from "@/components/ui/CodeBlock";
import { Slider } from "@/components/ui/Slider";
import {
  Stat,
  StatBar,
  StatDelta,
  StatDescription,
  StatValue,
} from "@/components/ui/Stat";
import { cn } from "@/lib/utils";

const CLI_OUTPUT = `$ npx @aloneday/planarui add button
✓ src/components/ui/Button.tsx
✓ src/components/ui/button-variants.ts
✓ src/lib/utils.ts
Done. 3 files written, 0 packages added.`;

function MetricCard({
  label,
  value,
  progress,
  color,
  delta,
  className,
}: {
  label: string;
  value: string;
  progress: number;
  color: "orange" | "indigo";
  delta: string;
  className?: string;
}) {
  return (
    <Card variant="inset" className={cn("w-72", className)}>
      <CardHeader>
        <CardTitle>
          <WalletIcon aria-hidden />
          {label}
        </CardTitle>
        <CardAction>
          <Button variant="ghost" size="icon-xs" aria-label="Options">
            <EllipsisVerticalIcon />
          </Button>
        </CardAction>
      </CardHeader>
      <CardPanel>
        <Stat className="gap-4">
          <StatValue>{value}</StatValue>
          <StatBar value={progress} color={color} label={label} />
          <StatDescription className="flex items-center gap-1.5 text-foreground">
            <StatDelta variant="text" trend="up">
              {delta}
            </StatDelta>
            vs. prior period
          </StatDescription>
        </Stat>
      </CardPanel>
    </Card>
  );
}

const pillars = [
  {
    title: "Copy",
    body: "add writes one component into src/components/ui. Its dependencies land in package.json.",
    figure: (
      <Bleed
        fade="right"
        className="h-60"
        innerClassName="top-6 left-6 w-[26rem]"
      >
        <div className="lp-slide" style={delay(0.2)}>
          <CodeBlock code={CLI_OUTPUT} language="bash" title="Terminal" />
        </div>
      </Bleed>
    ),
  },
  {
    title: "Compose",
    body: "Blocks stack components into screens: settings, auth, billing, dashboards.",
    figure: (
      <Bleed
        fade="corner"
        className="h-60"
        innerClassName="top-6 left-6 w-[30rem]"
      >
        <MetricCard
          label="Revenue"
          value="$48,290"
          progress={72}
          color="orange"
          delta="+18.4%"
          className="lp-rise"
        />
        <div
          className="lp-rise absolute top-24 left-56"
          style={delay(0.25)}
        >
          <MetricCard
            label="Orders"
            value="774"
            progress={54}
            color="indigo"
            delta="+9.2%"
          />
        </div>
      </Bleed>
    ),
  },
  {
    title: "Theme",
    body: "One --radius, one palette, two themes. Every component reads the same sheet.",
    figure: (
      <Bleed
        fade="corner"
        className="h-60"
        innerClassName="top-6 left-6 w-[26rem]"
      >
        <div className="flex w-80 flex-col gap-4">
          <div className="lp-rise flex flex-col gap-2" style={delay(0.1)}>
            <span className="text-xs font-medium">Radius</span>
            <Slider defaultValue={[62]} aria-label="Radius" />
          </div>
          <div
            className="lp-rise flex flex-wrap gap-1.5"
            style={delay(0.25)}
          >
            <Badge color="indigo">Indigo</Badge>
            <Badge color="cyan">Cyan</Badge>
            <Badge color="jade">Jade</Badge>
            <Badge color="orange">Orange</Badge>
            <Badge color="crimson">Crimson</Badge>
          </div>
          <div className="lp-rise flex gap-2" style={delay(0.4)}>
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
          </div>
        </div>
      </Bleed>
    ),
  },
];

/** Copy, compose, theme: three real components, cut by their frame. */
export function PillarFigures() {
  return (
    <InView className={cn(closedGridClassName, "mt-14 md:grid-cols-3")}>
      {pillars.map((pillar, index) => (
        <div
          key={pillar.title}
          className="lp-cell lp-rise flex flex-col gap-4 bg-background p-6"
          style={delay(index * 0.12)}
        >
          <div className="overflow-hidden rounded-2xl">
            {pillar.figure}
          </div>
          <div>
            <h3 className="text-sm font-medium">{pillar.title}</h3>
            <p className="mt-1 text-sm text-pretty text-muted-foreground">
              {pillar.body}
            </p>
          </div>
        </div>
      ))}
    </InView>
  );
}
