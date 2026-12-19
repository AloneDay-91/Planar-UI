"use client"

import * as React from "react"
import {
  Area,
  AreaChart,
  ReferenceDot,
  ReferenceLine,
} from "recharts"
import {
  BadgePercentIcon,
  BarChart3Icon,
  BellIcon,
  BookmarkIcon,
  CircleHelpIcon,
  ClipboardListIcon,
  EllipsisVerticalIcon,
  FileTextIcon,
  FilterIcon,
  LayersIcon,
  LayoutGridIcon,
  MegaphoneIcon,
  PlugIcon,
  ReceiptIcon,
  SettingsIcon,
  ShoppingBagIcon,
  TrendingUpIcon,
  UserIcon,
  UsersIcon,
  WalletIcon,
  ZapIcon,
} from "lucide-react"

import { BarList, type BarListItem } from "@/components/ui/BarList"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/Breadcrumb"
import { Button } from "@/components/ui/Button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from "@/components/ui/Card"
import {
  Chart,
  ChartGrid,
  ChartTooltip,
  ChartXAxis,
  ChartYAxis,
  chartColor,
} from "@/components/ui/Chart"
import { DateRangePicker, type DateRange } from "@/components/ui/DateRangePicker"
import { SearchInput } from "@/components/ui/SearchInput"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select"
import { Separator } from "@/components/ui/Separator"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarPanel,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/Sidebar"
import {
  Stat,
  StatBar,
  type StatBarColor,
  StatDelta,
  StatDescription,
  StatValue,
} from "@/components/ui/Stat"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/Table"
import { cn } from "@/lib/utils"

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

type NavItem = {
  label: string
  icon: React.ComponentType<{ className?: string }>
  badge?: string
}

const NAV: { label: string; items: NavItem[] }[] = [
  {
    label: "Workspace",
    items: [
      { label: "Overview", icon: LayoutGridIcon },
      { label: "Audience", icon: UserIcon },
      { label: "Campaigns", icon: MegaphoneIcon },
      { label: "Content", icon: FileTextIcon },
      { label: "Automations", icon: ZapIcon },
      { label: "Analytics", icon: BarChart3Icon },
    ],
  },
  {
    label: "Audience",
    items: [
      { label: "Subscribers", icon: UsersIcon, badge: "18.4k" },
      { label: "Segments", icon: FilterIcon },
      { label: "Signup forms", icon: ClipboardListIcon },
      { label: "Integrations", icon: PlugIcon },
    ],
  },
  {
    label: "Insights",
    items: [
      { label: "Performance", icon: TrendingUpIcon },
      { label: "Reports", icon: FileTextIcon },
      { label: "Revenue", icon: ReceiptIcon },
    ],
  },
]

type Metric = {
  label: string
  icon: React.ComponentType<{ className?: string }>
  value: string
  progress: number
  color: StatBarColor
  delta: string
}

const METRICS: Metric[] = [
  { label: "Revenue", icon: WalletIcon, value: "$48,290", progress: 72, color: "orange", delta: "+18.4%" },
  { label: "Orders", icon: ShoppingBagIcon, value: "774", progress: 54, color: "indigo", delta: "+9.2%" },
  { label: "Conversion rate", icon: BadgePercentIcon, value: "3.1%", progress: 31, color: "jade", delta: "+0.4%" },
  { label: "Avg. order value", icon: ReceiptIcon, value: "$62.40", progress: 62, color: "cyan", delta: "+8.4%" },
]

// 30 days, Nov 15 to Dec 14. The spike on Nov 27 is Black Friday week; Dec 2 is the gift guide.
const CURRENT_RAW = [
  1080, 1180, 1220, 1260, 1210, 1290, 1240, 1300, 1270, 1340, 1520, 3480,
  2700, 2180, 2350, 2010, 2280, 2840, 2120, 1490, 1440, 1460, 1500, 1390,
  1480, 1520, 1440, 1460, 1410, 1620,
]
const PREVIOUS_RAW = [
  1040, 1100, 1180, 1150, 1210, 1190, 1240, 1260, 1230, 1280, 1300, 1580,
  1450, 1390, 1600, 1380, 1420, 1460, 1500, 1520, 1480, 1460, 1510, 1490,
  1530, 1480, 1600, 1590, 1560, 1580,
]
// Scaled so the series add up to the totals shown in the KPI card and legend.
function scaleTo(values: number[], total: number) {
  const raw = values.reduce((a, b) => a + b, 0)
  const scaled = values.map((v) => Math.round((v * total) / raw))
  scaled[scaled.length - 1] += total - scaled.reduce((a, b) => a + b, 0)
  return scaled
}
const CURRENT = scaleTo(CURRENT_RAW, 48290)
const PREVIOUS = scaleTo(PREVIOUS_RAW, 40786)
const ANNOTATION = { index: 17, text: "Holiday Gift Guide sent" }

const START = new Date(2026, 10, 15)

function dayLabel(offset: number) {
  const date = new Date(START)
  date.setDate(START.getDate() + offset)
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" })
}

const DAILY = CURRENT.map((current, i) => ({
  label: dayLabel(i),
  current,
  previous: PREVIOUS[i],
}))

const WEEKLY = Array.from({ length: Math.ceil(DAILY.length / 7) }, (_, w) => {
  const days = DAILY.slice(w * 7, w * 7 + 7)
  return {
    label: `Week of ${days[0].label}`,
    current: days.reduce((sum, d) => sum + d.current, 0),
    previous: days.reduce((sum, d) => sum + d.previous, 0),
  }
})

const sum = (values: number[]) => values.reduce((a, b) => a + b, 0)
const usd = (value: number) =>
  value.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })

const CHANNELS: (BarListItem & { share: string; growth: string })[] = [
  { key: "online", name: "Online payments", value: 26800, color: "orange", share: "48%", growth: "+21.6%" },
  { key: "subscriptions", name: "Subscriptions", value: 16400, color: "crimson", share: "30%", growth: "+6.8%" },
  { key: "in-store", name: "In-store sales", value: 12200, color: "indigo", share: "22%", growth: "+11.9%" },
]

const COHORTS = [
  { month: "Jul 2026", size: 486, retention: [100, 64, 52, 47, 44, 41] },
  { month: "Aug 2026", size: 512, retention: [100, 61, 50, 45, 42] },
  { month: "Sep 2026", size: 468, retention: [100, 66, 54, 48] },
  { month: "Oct 2026", size: 541, retention: [100, 63, 51] },
  { month: "Nov 2026", size: 1126, retention: [100, 58] },
  { month: "Dec 2026", size: 624, retention: [100] },
]
const COHORT_MONTHS = ["M0", "M1", "M2", "M3", "M4", "M5"]

/* ------------------------------------------------------------------ */
/* Pieces                                                              */
/* ------------------------------------------------------------------ */

function MetricCard({ metric }: { metric: Metric }) {
  const Icon = metric.icon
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
          <StatBar value={metric.progress} color={metric.color} label={`${metric.label} against target`}
            tooltip={`${metric.progress}% of the monthly target`} />
          <StatDescription className="flex items-center gap-1.5 text-foreground">
            <StatDelta variant="text" trend="up">
              {metric.delta}
            </StatDelta>
            vs. prior period
          </StatDescription>
        </Stat>
      </CardPanel>
    </Card>
  )
}

// Dark pill above the annotated day, drawn in the chart's SVG.
function AnnotationLabel({ viewBox, text }: { viewBox?: { x?: number; y?: number }; text: string }) {
  const x = viewBox?.x ?? 0
  const y = viewBox?.y ?? 0
  const width = text.length * 6.2 + 20
  return (
    <g transform={`translate(${x - width / 2}, ${y + 2})`}>
      <rect width={width} height={22} rx={8} fill="var(--primary)" />
      <text
        x={width / 2}
        y={15}
        textAnchor="middle"
        fontSize={11}
        fontWeight={500}
        fill="var(--primary-foreground)"
      >
        {text}
      </text>
    </g>
  )
}

type Compare = "previous-period" | "none"
type Granularity = "daily" | "weekly"

const COMPARE_ITEMS: Record<Compare, string> = {
  "previous-period": "Compare: Previous period",
  none: "No comparison",
}
const GRANULARITY_ITEMS: Record<Granularity, string> = { daily: "Daily", weekly: "Weekly" }

function RevenueChart() {
  const gradientId = React.useId().replace(/:/g, "")
  const [compare, setCompare] = React.useState<Compare>("previous-period")
  const [granularity, setGranularity] = React.useState<Granularity>("daily")

  const data = granularity === "daily" ? DAILY : WEEKLY
  const annotated = granularity === "daily" ? DAILY[ANNOTATION.index] : null
  const last = data[data.length - 1]

  return (
    <Card>
      <CardHeader className="@max-2xl/main:grid-cols-1">
        <CardTitle>Revenue</CardTitle>
        <CardDescription className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span>{GRANULARITY_ITEMS[granularity]} · Nov 15 – Dec 14</span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2 rounded-xs bg-orange-solid" />
            This period · {usd(sum(CURRENT))}
          </span>
          {compare === "previous-period" ? (
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2 rounded-xs bg-orange-line" />
              Previous period · {usd(sum(PREVIOUS))}
            </span>
          ) : null}
        </CardDescription>
        <CardAction className="gap-2 @max-2xl/main:col-start-1 @max-2xl/main:row-span-1 @max-2xl/main:row-start-auto @max-2xl/main:justify-self-start">
          <Select
            items={COMPARE_ITEMS}
            value={compare}
            onValueChange={(value) => setCompare(value as Compare)}
          >
            <SelectTrigger size="sm" aria-label="Comparison">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(COMPARE_ITEMS).map(([value, label]) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            items={GRANULARITY_ITEMS}
            value={granularity}
            onValueChange={(value) => setGranularity(value as Granularity)}
          >
            <SelectTrigger size="sm" aria-label="Granularity">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(GRANULARITY_ITEMS).map(([value, label]) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardAction>
      </CardHeader>
      <CardContent>
        <Chart
          className="aspect-auto h-72"
          config={{
            current: { label: "This period", color: "var(--orange-solid)" },
            previous: { label: "Previous period", color: "var(--orange-line)" },
          }}
        >
          <AreaChart data={data} margin={{ top: 28, right: 12, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={chartColor("current")} stopOpacity={0.22} />
                <stop offset="100%" stopColor={chartColor("current")} stopOpacity={0} />
              </linearGradient>
            </defs>
            <ChartGrid />
            <ChartXAxis dataKey="label" interval="preserveStartEnd" minTickGap={32} />
            <ChartYAxis
              width={44}
              tickCount={5}
              domain={[0, (max: number) => Math.ceil(max / 1000) * 1000]}
              tickFormatter={(value: number) =>
                value === 0 ? "$0" : `$${Number((value / 1000).toFixed(1))}K`
              }
            />
            <ChartTooltip />
            {compare === "previous-period" ? (
              <Area
                type="monotone"
                dataKey="previous"
                stroke={chartColor("previous")}
                strokeWidth={1.5}
                fill="none"
                dot={false}
                isAnimationActive={false}
              />
            ) : null}
            <Area
              type="monotone"
              dataKey="current"
              stroke={chartColor("current")}
              strokeWidth={1.75}
              fill={`url(#${gradientId})`}
              dot={false}
              activeDot={{ r: 4, fill: chartColor("current"), stroke: "var(--background)", strokeWidth: 2 }}
              isAnimationActive={false}
            />
            {annotated ? (
              <ReferenceLine
                x={annotated.label}
                stroke={chartColor("current")}
                strokeDasharray="2 3"
                label={<AnnotationLabel text={`${annotated.label} · ${ANNOTATION.text}`} />}
              />
            ) : null}
            {annotated ? (
              <ReferenceDot
                x={annotated.label}
                y={annotated.current}
                r={5}
                fill="var(--background)"
                stroke={chartColor("current")}
                strokeWidth={2.5}
              />
            ) : null}
            <ReferenceDot
              x={last.label}
              y={last.current}
              r={5}
              fill="var(--background)"
              stroke={chartColor("current")}
              strokeWidth={2.5}
            />
          </AreaChart>
        </Chart>
      </CardContent>
    </Card>
  )
}

type Volume = "gross" | "net"
const VOLUME_ITEMS: Record<Volume, string> = { gross: "Gross volume", net: "Net volume" }
const REFUNDS = 4830
const FEES = 2280

function ChannelCard() {
  const [volume, setVolume] = React.useState<Volume>("gross")
  const gross = sum(CHANNELS.map((c) => c.value))
  const ratio = volume === "gross" ? 1 : (gross - REFUNDS - FEES) / gross

  return (
    <Card>
      <CardHeader>
        <CardTitle>Revenue by channel</CardTitle>
        <CardDescription>
          {usd(gross)} gross before {usd(REFUNDS)} refunds and {usd(FEES)} fees
        </CardDescription>
        <CardAction>
          <Select
            items={VOLUME_ITEMS}
            value={volume}
            onValueChange={(value) => setVolume(value as Volume)}
          >
            <SelectTrigger size="sm" aria-label="Volume">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(VOLUME_ITEMS).map(([value, label]) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardAction>
      </CardHeader>
      <CardContent>
        <BarList
          className="gap-2.5"
          max={gross * 0.6}
          data={CHANNELS.map(({ share, growth, ...channel }) => ({
            ...channel,
            value: Math.round(channel.value * ratio),
            meta: `${share} · ${growth}`,
          }))}
          valueFormatter={usd}
        />
      </CardContent>
    </Card>
  )
}

type CohortView = "percent" | "customers"
const COHORT_ITEMS: Record<CohortView, string> = { percent: "Percent", customers: "Customers" }

function CohortCard() {
  const [view, setView] = React.useState<CohortView>("percent")

  return (
    <Card>
      <CardHeader>
        <CardTitle>Cohort retention</CardTitle>
        <CardDescription>Customers who ordered again, by first-order month</CardDescription>
        <CardAction>
          <Select
            items={COHORT_ITEMS}
            value={view}
            onValueChange={(value) => setView(value as CohortView)}
          >
            <SelectTrigger size="sm" aria-label="Values">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(COHORT_ITEMS).map(([value, label]) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardAction>
      </CardHeader>
      <CardContent>
        <Table className="border-separate border-spacing-1 text-xs">
          <TableHeader>
            <TableRow className="border-0 hover:bg-transparent">
              <TableHead className="h-6 px-0">
                <span className="sr-only">Cohort</span>
              </TableHead>
              {COHORT_MONTHS.map((month) => (
                <TableHead key={month} className="h-6 px-0 text-center font-normal">
                  {month}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {COHORTS.map((cohort) => (
              <TableRow key={cohort.month} className="border-0 hover:bg-transparent">
                <TableCell className="px-0 py-0 pe-2 whitespace-nowrap">
                  <span className="font-medium">{cohort.month}</span>{" "}
                  <span className="text-muted-foreground tabular-nums">
                    {cohort.size.toLocaleString("en-US")}
                  </span>
                </TableCell>
                {COHORT_MONTHS.map((month, i) => {
                  const pct = cohort.retention[i]
                  if (pct === undefined) {
                    return (
                      <TableCell key={month} className="h-7 rounded-md bg-muted p-0">
                        <span className="sr-only">No data yet</span>
                      </TableCell>
                    )
                  }
                  return (
                    <TableCell
                      key={month}
                      className={cn(
                        "h-7 min-w-11 rounded-md p-0 text-center font-medium tabular-nums",
                        pct >= 70 ? "text-orange-on-solid" : "text-foreground"
                      )}
                      style={{
                        backgroundColor: `color-mix(in oklch, var(--orange-solid) ${Math.round(pct * 0.85)}%, var(--background))`,
                      }}
                    >
                      {view === "percent"
                        ? `${pct}%`
                        : Math.round((cohort.size * pct) / 100).toLocaleString("en-US")}
                    </TableCell>
                  )
                })}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export function AnalyticsDashboard({ className }: { className?: string }) {
  const [active, setActive] = React.useState("Analytics")
  const [search, setSearch] = React.useState("")
  const [range, setRange] = React.useState<DateRange>({
    from: new Date(2026, 10, 15),
    to: new Date(2026, 11, 14),
  })

  return (
    <div
      className={cn(
        "overflow-hidden rounded-[min(var(--radius-4xl),24px)] border border-border",
        className
      )}
    >
      <SidebarProvider shortcut={false} className="h-[960px] bg-muted/40">
        <Sidebar variant="inset-panel" collapsible="icon">
          <SidebarHeader>
            <div className="flex h-8 items-center gap-2 px-1.5">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <LayersIcon className="size-3.5" />
              </span>
              <span className="truncate text-sm font-medium">Planar Studio</span>
            </div>
          </SidebarHeader>
          <SidebarContent>
            {NAV.map((group) => (
              <SidebarGroup key={group.label}>
                <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {group.items.map((item) => (
                      <SidebarMenuItem key={`${group.label}-${item.label}`}>
                        <SidebarMenuButton
                          isActive={active === item.label}
                          tooltip={item.label}
                          onClick={() => setActive(item.label)}
                        >
                          <item.icon className="size-4" />
                          <span>{item.label}</span>
                        </SidebarMenuButton>
                        {item.badge ? (
                          <SidebarMenuBadge color="orange">
                            {item.badge}
                          </SidebarMenuBadge>
                        ) : null}
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            ))}
          </SidebarContent>
          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Help & support">
                  <CircleHelpIcon className="size-4" />
                  <span>Help &amp; support</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Workspace settings">
                  <SettingsIcon className="size-4" />
                  <span>Workspace settings</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset className="@container/main">
          <header className="flex shrink-0 items-center justify-between gap-3 px-4 py-2.5 @3xl/main:px-2">
            <div className="flex min-w-0 items-center gap-2">
              <SidebarTrigger size="icon-sm" />
              <Separator orientation="vertical" className="h-4" />
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <span className="whitespace-nowrap text-muted-foreground">Workspace</span>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>{active}</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
            </div>
            <div className="flex items-center gap-2">
              <SearchInput
                value={search}
                onValueChange={setSearch}
                placeholder="Search"
                aria-label="Search the workspace"
                className="hidden w-56 @lg/main:flex"
              />
              <Button variant="ghost" size="icon-sm" aria-label="Notifications">
                <BellIcon />
              </Button>
            </div>
          </header>

          <SidebarPanel className="gap-5 p-4 @xl/main:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1">
                <h1 className="m-0 font-heading text-xl font-medium tracking-tight">Analytics</h1>
                <p className="m-0 text-sm text-muted-foreground">
                  Explore any metric across channels, compare periods and save views.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <DateRangePicker
                  value={range}
                  onValueChange={setRange}
                  formatString="MMM d"
                  clearable={false}
                  align="end"
                  aria-label="Date range"
                />
                <Button variant="outline" size="sm">
                  <BookmarkIcon data-icon="inline-start" />
                  Save view
                </Button>
              </div>
            </div>

            <div className="grid gap-3 @lg/main:grid-cols-2 @5xl/main:grid-cols-4">
              {METRICS.map((metric) => (
                <MetricCard key={metric.label} metric={metric} />
              ))}
            </div>

            <RevenueChart />

            <div className="grid gap-3 @4xl/main:grid-cols-2">
              <ChannelCard />
              <CohortCard />
            </div>
          </SidebarPanel>
        </SidebarInset>
      </SidebarProvider>
    </div>
  )
}
