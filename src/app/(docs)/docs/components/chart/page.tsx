import { ChartBarPreview, ChartExamples } from "@/components/docs/ChartExamples"
import { ComponentDocs } from "@/components/docs/ComponentDocs"

export default function ChartPage() {
  return (
    <ComponentDocs
      name="Chart"
      description="Charts on Recharts that follow the theme: the primary stepped toward the background, or the status hues for several series. A detailed tooltip, legend with icons, gradient fills, compact axes, and loading and empty states."
      preview={<ChartBarPreview />}
      previewClassName="px-5 py-6"
      usage={`import { Bar, BarChart } from "recharts"

import { Chart, ChartGrid, ChartLegend, ChartTooltip, ChartXAxis, ChartYAxis } from "@/components/ui/Chart"

const readers = [
  { month: "Jan", readers: 420, returning: 260, subscribers: 180 },
  { month: "Feb", readers: 380, returning: 240, subscribers: 210 },
  { month: "Mar", readers: 510, returning: 310, subscribers: 240 },
  // …
]

<Chart
  config={{
    readers: { label: "Readers" },
    returning: { label: "Returning" },
    subscribers: { label: "Subscribers" },
  }}
>
  <BarChart data={readers} barGap={2}>
    <ChartGrid />
    <ChartXAxis dataKey="month" />
    <ChartYAxis />
    <ChartTooltip indicator="line" />
    <ChartLegend />
    <Bar dataKey="readers" fill="var(--color-readers)" radius={[4, 4, 0, 0]} />
    <Bar dataKey="returning" fill="var(--color-returning)" radius={[4, 4, 0, 0]} />
    <Bar dataKey="subscribers" fill="var(--color-subscribers)" radius={[4, 4, 0, 0]} />
  </BarChart>
</Chart>`}
      extraHeadings={[
        { id: "area", text: "Area", level: 2 },
        { id: "line", text: "Line", level: 2 },
        { id: "donut", text: "Donut", level: 2 },
        { id: "series", text: "Several series", level: 2 },
        { id: "tooltip", text: "Tooltip", level: 2 },
        { id: "states", text: "Loading and empty", level: 2 },
      ]}
      extra={<ChartExamples />}
    />
  )
}
