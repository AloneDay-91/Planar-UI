import {
  BadgePercentIcon,
  EllipsisVerticalIcon,
  ReceiptIcon,
  ShoppingBagIcon,
  WalletIcon,
} from "lucide-react";

import { CodeBlock } from "@/components/docs/CodeBlock";
import { ComponentDocs } from "@/components/docs/ComponentDocs";
import { Preview } from "@/components/docs/Preview";
import { Button } from "@/components/ui/Button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from "@/components/ui/Card";
import {
  Stat,
  StatBar,
  type StatBarColor,
  StatDelta,
  StatDescription,
  StatValue,
} from "@/components/ui/Stat";

function ReleaseCard({ variant }: { variant?: "default" | "secondary" }) {
  return (
    <Card className="max-w-sm flex-1" variant={variant}>
      <CardHeader>
        <CardTitle>Release notes</CardTitle>
        <CardDescription>
          Paper tokens, pill buttons, Base UI for behavior.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">Planar UI 0.2</p>
      </CardContent>
      <CardFooter>
        <Button
          size="sm"
          variant={variant === "secondary" ? "outline" : "default"}
        >
          Read
        </Button>
      </CardFooter>
    </Card>
  );
}

const metrics: {
  label: string;
  icon: typeof WalletIcon;
  value: string;
  progress: number;
  color: StatBarColor;
  delta: string;
}[] = [
  { label: "Revenue", icon: WalletIcon, value: "$48,290", progress: 72, color: "orange", delta: "+18.4%" },
  { label: "Orders", icon: ShoppingBagIcon, value: "774", progress: 54, color: "indigo", delta: "+9.2%" },
  { label: "Conversion rate", icon: BadgePercentIcon, value: "3.1%", progress: 31, color: "jade", delta: "+0.4%" },
  { label: "Avg. order value", icon: ReceiptIcon, value: "$62.40", progress: 62, color: "cyan", delta: "+8.4%" },
];

function MetricCard({ metric }: { metric: (typeof metrics)[number] }) {
  const Icon = metric.icon;
  return (
    <Card variant="inset">
      <CardHeader>
        <CardTitle>
          <Icon aria-hidden />
          {metric.label}
        </CardTitle>
        <CardAction>
          <Button variant="ghost" size="icon-xs" aria-label={`${metric.label} options`}>
            <EllipsisVerticalIcon />
          </Button>
        </CardAction>
      </CardHeader>
      <CardPanel>
        <Stat className="gap-4">
          <StatValue>{metric.value}</StatValue>
          <StatBar
            value={metric.progress}
            color={metric.color}
            label={`${metric.label} against target`}
            tooltip={`${metric.progress}% of the monthly target`}
          />
          <StatDescription className="flex items-center gap-1.5 text-foreground">
            <StatDelta variant="text" trend="up">
              {metric.delta}
            </StatDelta>
            vs. prior period
          </StatDescription>
        </Stat>
      </CardPanel>
    </Card>
  );
}

export default function CardPage() {
  return (
    <ComponentDocs
      name="Card"
      description="Flat surface, no shadow. Default for outlines. Secondary uses the field fill, with no border. Inset sets the header on a grey frame and the body in a paper panel."
      preview={<ReleaseCard />}
      usage={`import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card"

<Card>
  <CardHeader>
    <CardTitle>Release notes</CardTitle>
    <CardDescription>Planar UI 0.2</CardDescription>
  </CardHeader>
  <CardContent>Content</CardContent>
</Card>`}
      extraHeadings={[
        { id: "variants", text: "Variants", level: 2 },
        { id: "inset", text: "Inset", level: 2 },
        { id: "metric-cards", text: "Metric cards", level: 2 },
      ]}
      extra={
        <>
          <section className="space-y-4">
            <h2 id="variants">Variants</h2>
            <Preview className="items-stretch gap-6">
              <ReleaseCard />
              <ReleaseCard variant="secondary" />
            </Preview>
            <CodeBlock
              code={`<Card>Outline, paper fill.</Card>
<Card variant="secondary">No border, field fill.</Card>
<Card variant="inset">Grey frame, body in a CardPanel.</Card>`}
            />
          </section>
          <section className="space-y-4">
            <h2 id="inset">Inset</h2>
            <p>
              The header sits on the grey frame, in muted ink. Put the body in{" "}
              <code>CardPanel</code>: a paper panel inset by 4px, with a radius
              that follows the card&apos;s. <code>CardAction</code> pins a
              button to the end of the header.
            </p>
            <Preview className="items-start gap-6">
              <Card variant="inset" className="w-full max-w-xs">
                <CardHeader>
                  <CardTitle>Next steps</CardTitle>
                </CardHeader>
                <CardPanel>Hello</CardPanel>
              </Card>
              <Card variant="inset" size="sm" className="w-full max-w-xs">
                <CardHeader>
                  <CardTitle>Next steps</CardTitle>
                  <CardAction>
                    <Button variant="ghost" size="icon-xs" aria-label="Options">
                      <EllipsisVerticalIcon />
                    </Button>
                  </CardAction>
                </CardHeader>
                <CardPanel>
                  <p className="text-muted-foreground">
                    Invite your team, then connect a repository.
                  </p>
                </CardPanel>
                <CardFooter>Updated 2 min ago</CardFooter>
              </Card>
            </Preview>
            <CodeBlock
              code={`import { Card, CardAction, CardHeader, CardPanel, CardTitle } from "@/components/ui/Card"

<Card variant="inset">
  <CardHeader>
    <CardTitle>Next steps</CardTitle>
    <CardAction>
      <Button variant="ghost" size="icon-xs" aria-label="Options">
        <EllipsisVerticalIcon />
      </Button>
    </CardAction>
  </CardHeader>
  <CardPanel>Hello</CardPanel>
</Card>`}
            />
          </section>
          <section className="space-y-4">
            <h2 id="metric-cards">Metric cards</h2>
            <p>
              Inset card, icon in the title, and a <code>Stat</code> in the
              panel: the figure, a <code>StatBar</code> cut into ticks in a
              status hue (hover it for the detail, set with <code>tooltip</code>), and the change as text.
            </p>
            <div className="grid w-full gap-3 sm:grid-cols-2">
              {metrics.map((metric) => (
                <MetricCard key={metric.label} metric={metric} />
              ))}
            </div>
            <CodeBlock
              code={`import { WalletIcon } from "lucide-react"
import { Card, CardHeader, CardPanel, CardTitle } from "@/components/ui/Card"
import { Stat, StatBar, StatDelta, StatDescription, StatValue } from "@/components/ui/Stat"

<Card variant="inset">
  <CardHeader>
    <CardTitle>
      <WalletIcon aria-hidden />
      Revenue
    </CardTitle>
  </CardHeader>
  <CardPanel>
    <Stat className="gap-4">
      <StatValue>$48,290</StatValue>
      <StatBar value={72} color="orange" label="Revenue against target" tooltip="72% of the monthly target" />
      <StatDescription className="flex items-center gap-1.5 text-foreground">
        <StatDelta variant="text" trend="up">+18.4%</StatDelta>
        vs. prior period
      </StatDescription>
    </Stat>
  </CardPanel>
</Card>`}
            />
          </section>
        </>
      }
    />
  );
}
