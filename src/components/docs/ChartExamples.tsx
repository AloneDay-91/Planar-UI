"use client"

import * as React from "react"
import { Area, AreaChart, Bar, BarChart, Cell, Label, Line, LineChart, Pie, PieChart } from "recharts"

import { CodeBlock } from "@/components/docs/CodeBlock"
import { Preview } from "@/components/docs/Preview"
import { Button } from "@/components/ui/Button"
import {
  Chart,
  ChartGradient,
  ChartGrid,
  ChartLegend,
  ChartTooltip,
  ChartXAxis,
  ChartYAxis,
  chartColor,
  formatCompact,
} from "@/components/ui/Chart"

const readers = [
  { month: "Jan", readers: 420, subscribers: 180, returning: 260 },
  { month: "Feb", readers: 380, subscribers: 210, returning: 240 },
  { month: "Mar", readers: 510, subscribers: 240, returning: 310 },
  { month: "Apr", readers: 460, subscribers: 260, returning: 290 },
  { month: "May", readers: 590, subscribers: 300, returning: 350 },
  { month: "Jun", readers: 640, subscribers: 320, returning: 400 },
  { month: "Jul", readers: 610, subscribers: 350, returning: 380 },
  { month: "Aug", readers: 680, subscribers: 370, returning: 420 },
  { month: "Sep", readers: 720, subscribers: 410, returning: 450 },
  { month: "Oct", readers: 700, subscribers: 430, returning: 470 },
  { month: "Nov", readers: 790, subscribers: 460, returning: 520 },
  { month: "Dec", readers: 860, subscribers: 500, returning: 560 },
]

const exportsByDay = [
  { day: "Dec 1", files: 18, images: 12, pdfs: 6 },
  { day: "Dec 2", files: 24, images: 15, pdfs: 8 },
  { day: "Dec 3", files: 21, images: 19, pdfs: 7 },
  { day: "Dec 4", files: 32, images: 17, pdfs: 11 },
  { day: "Dec 5", files: 28, images: 22, pdfs: 9 },
  { day: "Dec 6", files: 12, images: 9, pdfs: 4 },
  { day: "Dec 7", files: 9, images: 7, pdfs: 3 },
  { day: "Dec 8", files: 26, images: 18, pdfs: 10 },
  { day: "Dec 9", files: 31, images: 23, pdfs: 12 },
  { day: "Dec 10", files: 35, images: 21, pdfs: 14 },
  { day: "Dec 11", files: 38, images: 27, pdfs: 13 },
  { day: "Dec 12", files: 33, images: 25, pdfs: 15 },
  { day: "Dec 13", files: 16, images: 11, pdfs: 6 },
  { day: "Dec 14", files: 14, images: 10, pdfs: 5 },
]

const themes = [
  { month: "Jan", light: 240, dark: 90, system: 140 },
  { month: "Feb", light: 220, dark: 110, system: 150 },
  { month: "Mar", light: 260, dark: 140, system: 170 },
  { month: "Apr", light: 230, dark: 160, system: 165 },
  { month: "May", light: 280, dark: 190, system: 190 },
  { month: "Jun", light: 300, dark: 210, system: 200 },
  { month: "Jul", light: 290, dark: 240, system: 215 },
  { month: "Aug", light: 270, dark: 260, system: 230 },
  { month: "Sep", light: 310, dark: 280, system: 240 },
  { month: "Oct", light: 295, dark: 310, system: 255 },
  { month: "Nov", light: 320, dark: 330, system: 270 },
  { month: "Dec", light: 340, dark: 360, system: 290 },
]

const traffic = [
  { week: "W1", organic: 3200, referral: 1400, social: 900 },
  { week: "W2", organic: 3600, referral: 1250, social: 1300 },
  { week: "W3", organic: 4100, referral: 1700, social: 1100 },
  { week: "W4", organic: 3900, referral: 2100, social: 1600 },
  { week: "W5", organic: 4700, referral: 1900, social: 2200 },
  { week: "W6", organic: 5200, referral: 2400, social: 1900 },
]

const revenue = [
  { month: "Jul", revenue: 18400, target: 20000 },
  { month: "Aug", revenue: 21900, target: 21000 },
  { month: "Sep", revenue: 20300, target: 22000 },
  { month: "Oct", revenue: 25800, target: 23000 },
  { month: "Nov", revenue: 29100, target: 24000 },
  { month: "Dec", revenue: 33600, target: 25000 },
]

const typefaces = [
  { name: "inter", value: 420 },
  { name: "fraunces", value: 260 },
  { name: "mono", value: 210 },
  { name: "instrument", value: 190 },
  { name: "tight", value: 160 },
]

const typefaceTotal = typefaces.reduce((sum, item) => sum + item.value, 0)

export function ChartBarPreview() {
  return (
    <Chart
      config={{
        readers: { label: "Readers" },
        returning: { label: "Returning" },
        subscribers: { label: "Subscribers" },
      }}
    >
      <BarChart data={readers} margin={{ top: 8, right: 8, left: 0, bottom: 0 }} barGap={2}>
        <ChartGrid />
        <ChartXAxis dataKey="month" />
        <ChartYAxis />
        <ChartTooltip indicator="line" />
        <ChartLegend />
        <Bar dataKey="readers" fill={chartColor("readers")} radius={[4, 4, 0, 0]} maxBarSize={10} />
        <Bar dataKey="returning" fill={chartColor("returning")} radius={[4, 4, 0, 0]} maxBarSize={10} />
        <Bar dataKey="subscribers" fill={chartColor("subscribers")} radius={[4, 4, 0, 0]} maxBarSize={10} />
      </BarChart>
    </Chart>
  )
}

export function ChartExamples() {
  const gradientId = React.useId().replace(/:/g, "")

  return (
    <div className="flex flex-col gap-12">
      <section className="space-y-4">
        <h2 id="area">Area</h2>
        <p>Stacked areas, each with a <code>ChartGradient</code> fill that fades into the background. Here with the status palette and a total in the tooltip.</p>
        <Preview className="px-5 py-6">
          <Chart
            palette="status"
            config={{
              files: { label: "Files" },
              images: { label: "Images" },
              pdfs: { label: "PDFs" },
            }}
          >
            <AreaChart data={exportsByDay} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <ChartGradient id={`${gradientId}-files`} color={chartColor("files")} from={0.35} to={0.05} />
                <ChartGradient id={`${gradientId}-images`} color={chartColor("images")} from={0.35} to={0.05} />
                <ChartGradient id={`${gradientId}-pdfs`} color={chartColor("pdfs")} from={0.35} to={0.05} />
              </defs>
              <ChartGrid />
              <ChartXAxis dataKey="day" />
              <ChartYAxis />
              <ChartTooltip showTotal />
              <ChartLegend />
              {(["pdfs", "images", "files"] as const).map((key) => (
                <Area
                  key={key}
                  type="monotone"
                  dataKey={key}
                  stackId="exports"
                  stroke={chartColor(key)}
                  strokeWidth={1.5}
                  fill={`url(#${gradientId}-${key})`}
                  dot={false}
                  activeDot={{ r: 3, fill: chartColor(key), stroke: "var(--background)", strokeWidth: 2 }}
                />
              ))}
            </AreaChart>
          </Chart>
        </Preview>
        <CodeBlock
          code={`<defs>
  <ChartGradient id="files" color="var(--color-files)" from={0.35} to={0.05} />
  <ChartGradient id="images" color="var(--color-images)" from={0.35} to={0.05} />
</defs>
<Area type="monotone" dataKey="images" stackId="exports" stroke="var(--color-images)" fill="url(#images)" />
<Area type="monotone" dataKey="files" stackId="exports" stroke="var(--color-files)" fill="url(#files)" />`}
        />
      </section>

      <section className="space-y-4">
        <h2 id="line">Line</h2>
        <p>Further series step down from the primary toward the background. Pass a color on the config to override a tone.</p>
        <Preview className="px-5 py-6">
          <Chart
            config={{
              dark: { label: "Dark" },
              system: { label: "System" },
              light: { label: "Light" },
            }}
          >
            <LineChart data={themes} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <ChartGrid />
              <ChartXAxis dataKey="month" />
              <ChartYAxis />
              <ChartTooltip />
              <ChartLegend />
              <Line
                type="monotone"
                dataKey="system"
                stroke={chartColor("system")}
                strokeWidth={1.5}
                dot={false}
                activeDot={{ r: 3, fill: chartColor("system"), stroke: "var(--background)", strokeWidth: 2 }}
              />
              <Line
                type="monotone"
                dataKey="light"
                stroke={chartColor("light")}
                strokeWidth={1.5}
                dot={false}
                activeDot={{ r: 3, fill: chartColor("light"), stroke: "var(--background)", strokeWidth: 2 }}
              />
              <Line
                type="monotone"
                dataKey="dark"
                stroke={chartColor("dark")}
                strokeWidth={1.5}
                dot={false}
                activeDot={{ r: 3, fill: chartColor("dark"), stroke: "var(--background)", strokeWidth: 2 }}
              />
            </LineChart>
          </Chart>
        </Preview>
        <CodeBlock
          code={`<Chart config={{ light: { label: "Light" }, dark: { label: "Dark" } }}>
  <LineChart data={themes}>
    <ChartGrid />
    <ChartXAxis dataKey="month" />
    <ChartTooltip />
    <ChartLegend />
    <Line dataKey="light" stroke="var(--color-light)" strokeWidth={1.5} dot={false} />
    <Line dataKey="dark" stroke="var(--color-dark)" strokeWidth={1.5} dot={false} />
  </LineChart>
</Chart>`}
        />
      </section>

      <section className="space-y-4">
        <h2 id="donut">Donut</h2>
        <p>Five slices in the status hues, with the total in the middle through a Recharts <code>Label</code>. The gap is the page background, not a colored stroke.</p>
        <Preview className="px-5 py-6">
          <Chart
            palette="status"
            className="mx-auto aspect-square max-w-72"
            config={{
              inter: { label: "Inter" },
              fraunces: { label: "Fraunces" },
              mono: { label: "JetBrains Mono" },
              instrument: { label: "Instrument Sans" },
              tight: { label: "Inter Tight" },
            }}
          >
            <PieChart>
              <ChartTooltip />
              <Pie
                data={typefaces}
                dataKey="value"
                nameKey="name"
                innerRadius="62%"
                outerRadius="86%"
                stroke="var(--background)"
                strokeWidth={2}
                paddingAngle={2}
              >
                {typefaces.map((item) => (
                  <Cell key={item.name} fill={chartColor(item.name)} />
                ))}
                <Label
                  position="center"
                  content={({ viewBox }) => {
                    const { cx, cy } = (viewBox ?? {}) as { cx?: number; cy?: number }
                    if (cx == null || cy == null) return null
                    return (
                      <text x={cx} y={cy} textAnchor="middle" dominantBaseline="middle">
                        <tspan x={cx} y={cy - 6} className="fill-foreground text-lg font-medium tabular-nums">
                          {typefaceTotal.toLocaleString("en-US")}
                        </tspan>
                        <tspan x={cx} y={cy + 14} className="fill-muted-foreground text-xs">
                          installs
                        </tspan>
                      </text>
                    )
                  }}
                />
              </Pie>
              <ChartLegend align="center" />
            </PieChart>
          </Chart>
        </Preview>
        <CodeBlock
          code={`<Pie data={typefaces} dataKey="value" nameKey="name" innerRadius="62%" outerRadius="86%" stroke="var(--background)" strokeWidth={2}>
  {typefaces.map((item) => (
    <Cell key={item.name} fill={\`var(--color-\${item.name})\`} />
  ))}
</Pie>`}
        />
      </section>

      <section className="space-y-4">
        <h2 id="series">Several series</h2>
        <p>
          <code>palette=&quot;status&quot;</code> gives each series a status hue so they read apart. Stack the bars, add a legend, and let the tooltip sum them with <code>showTotal</code>. A config entry can also name a hue: <code>{`{ color: "jade" }`}</code>.
        </p>
        <Preview className="px-5 py-6">
          <Chart
            palette="status"
            config={{
              organic: { label: "Organic" },
              referral: { label: "Referral" },
              social: { label: "Social" },
            }}
          >
            <BarChart data={traffic} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <ChartGrid />
              <ChartXAxis dataKey="week" />
              <ChartYAxis />
              <ChartTooltip indicator="line" showTotal />
              <ChartLegend />
              <Bar dataKey="organic" stackId="a" fill={chartColor("organic")} maxBarSize={32} />
              <Bar dataKey="referral" stackId="a" fill={chartColor("referral")} maxBarSize={32} />
              <Bar dataKey="social" stackId="a" fill={chartColor("social")} radius={[6, 6, 0, 0]} maxBarSize={32} />
            </BarChart>
          </Chart>
        </Preview>
        <CodeBlock
          code={`<Chart palette="status" config={{ organic: { label: "Organic" }, referral: { label: "Referral" }, social: { label: "Social" } }}>
  <BarChart data={traffic}>
    <ChartGrid />
    <ChartXAxis dataKey="week" />
    <ChartYAxis />
    <ChartTooltip indicator="line" showTotal />
    <ChartLegend />
    <Bar dataKey="organic" stackId="a" fill="var(--color-organic)" />
    <Bar dataKey="referral" stackId="a" fill="var(--color-referral)" />
    <Bar dataKey="social" stackId="a" fill="var(--color-social)" radius={[6, 6, 0, 0]} />
  </BarChart>
</Chart>`}
        />
      </section>

      <section className="space-y-4">
        <h2 id="tooltip">Tooltip</h2>
        <p>
          <code>indicator</code> picks the marker (<code>dot</code>, <code>line</code>, <code>dashed</code>), <code>formatValue</code> and <code>formatLabel</code> shape the text, <code>hideLabel</code> and <code>hideIndicator</code> trim it. The y axis abbreviates large numbers by default (<code>formatCompact</code>).
        </p>
        <Preview className="px-5 py-6">
          <Chart
            config={{
              revenue: { label: "Revenue" },
              target: { label: "Target", color: "var(--muted-foreground)" },
            }}
          >
            <AreaChart data={revenue} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <ChartGradient id={`${gradientId}-revenue`} color={chartColor("revenue")} from={0.22} />
              </defs>
              <ChartGrid />
              <ChartXAxis dataKey="month" />
              <ChartYAxis tickFormatter={(value: number) => `$${formatCompact(value)}`} />
              <ChartTooltip
                indicator="dashed"
                formatLabel={(label) => `${label} 2026`}
                formatValue={(value) => `$${Number(value).toLocaleString("en-US")}`}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke={chartColor("revenue")}
                strokeWidth={1.5}
                fill={`url(#${gradientId}-revenue)`}
                activeDot={{ r: 3, fill: chartColor("revenue"), stroke: "var(--background)", strokeWidth: 2 }}
              />
              <Line
                type="monotone"
                dataKey="target"
                stroke={chartColor("target")}
                strokeWidth={1.5}
                strokeDasharray="4 4"
                dot={false}
                activeDot={false}
              />
            </AreaChart>
          </Chart>
        </Preview>
        <CodeBlock
          code={`<ChartYAxis tickFormatter={(value) => \`$\${formatCompact(value)}\`} />
<ChartTooltip
  indicator="dashed"
  formatLabel={(label) => \`\${label} 2026\`}
  formatValue={(value) => \`$\${Number(value).toLocaleString("en-US")}\`}
/>`}
        />
      </section>

      <section className="space-y-4">
        <h2 id="states">Loading and empty</h2>
        <p>
          <code>loading</code> shows a pulsing skeleton while data arrives. <code>empty</code> takes <code>true</code> or your own message.
        </p>
        <ChartStatesDemo />
        <CodeBlock
          code={`<Chart config={config} loading={isLoading} empty={!data.length && "No exports this week"}>
  <BarChart data={data}>…</BarChart>
</Chart>`}
        />
      </section>
    </div>
  )
}

function ChartStatesDemo() {
  const [state, setState] = React.useState<"loading" | "empty" | "data">("loading")

  return (
    <Preview className="flex-col items-stretch gap-4 px-5 py-6">
      <div className="flex gap-1.5">
        {(["loading", "empty", "data"] as const).map((value) => (
          <Button
            key={value}
            size="xs"
            variant={state === value ? "secondary" : "ghost"}
            onClick={() => setState(value)}
          >
            {value === "loading" ? "Loading" : value === "empty" ? "Empty" : "Data"}
          </Button>
        ))}
      </div>
      <Chart
        config={{ files: { label: "Files" }, images: { label: "Images" } }}
        loading={state === "loading"}
        empty={state === "empty" ? "No exports this week" : undefined}
      >
        <BarChart data={exportsByDay} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <ChartGrid />
          <ChartXAxis dataKey="day" />
          <ChartYAxis hide />
          <ChartTooltip />
          <ChartLegend />
          <Bar dataKey="files" fill={chartColor("files")} radius={[4, 4, 0, 0]} maxBarSize={14} />
          <Bar dataKey="images" fill={chartColor("images")} radius={[4, 4, 0, 0]} maxBarSize={14} />
        </BarChart>
      </Chart>
    </Preview>
  )
}
