"use client"

import {
  Children,
  isValidElement,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react"

import {
  AttachmentDemo,
  ChainOfThoughtDemo,
  ChatDemo,
  CheckpointDemo,
  CodeBlockDemo,
  ConfirmationDemo,
  ContextDemo,
  FileTreeDemo,
  InlineCitationDemo,
  MessageDemo,
  ModelSelectorDemo,
  PlanDemo,
  PromptWithAttachmentsDemo,
  QueueDemo,
  ReasoningDemo,
  SourcesDemo,
  StackTraceDemo,
  SubagentDemo,
  SuggestionDemo,
  TaskDemo,
  TerminalDemo,
  TestResultsDemo,
  ToolDemo,
  TraceDemo,
} from "@/components/docs/AiExamples"
import {
  EmojiPickerDemo,
  EventCalendarDemo,
  GaugeDemo,
  HeatmapDemo,
  ImageCropperDemo,
  MarkdownDemo,
  MentionInputDemo,
  NumberTickerDemo,
  OnboardingChecklistDemo,
  SignaturePadDemo,
} from "@/components/docs/AppExamples"
import { CalendarPreview } from "@/components/docs/CalendarExamples"
import { CarouselPreview } from "@/components/docs/CarouselExamples"
import { ChartBarPreview } from "@/components/docs/ChartExamples"
import {
  BarListDemo,
  GanttDemo,
  SparklineDemo,
  TreeTableDemo,
  UptimeBarDemo,
  VirtualListDemo,
} from "@/components/docs/DataExtraExamples"
import { DataTableDemo } from "@/components/docs/DataTableExamples"
import { DatePickerPreview } from "@/components/docs/DatePickerExamples"
import { FileUploadDemo } from "@/components/docs/FileUploadExamples"
import { FilterBarDemo } from "@/components/docs/FilterBarExamples"
import {
  CreditCardInputDemo,
  CronPickerDemo,
  DateRangePickerDemo,
  KeyValueEditorDemo,
  MultiSelectDemo,
  TreeSelectDemo,
  VoiceInputDemo,
} from "@/components/docs/FormsExtraExamples"
import {
  DockDemo,
  LightboxDemo,
  QrCodeDemo,
  TransferListDemo,
} from "@/components/docs/LayoutExtraExamples"
import { AudioPlayerDemo, ComparisonSliderDemo } from "@/components/docs/MediaExamples"
import {
  ImageGalleryDemo,
  NotificationDemo,
  RelativeTimeDemo,
  TourDemo,
  VideoDemo,
} from "@/components/docs/MiscExamples"
import {
  ActivityFeedDemo,
  ApiKeyFieldDemo,
  CommentThreadDemo,
  KeyboardShortcutsDialogDemo,
  UsageMeterDemo,
} from "@/components/docs/SaasExtraExamples"
import { TypographyPreview } from "@/components/docs/TypographyExamples"
import {
  CurrencyInputDemo,
  DiffViewerDemo,
  InlineEditDemo,
  KanbanDemo,
  PhoneInputDemo,
  SelectionBarDemo,
} from "@/components/docs/WorkflowExamples"
import {
  BillingTile,
  ChangelogTile,
  CommandTile,
  CustomersTile,
  DangerTile,
  EditorTile,
  EmptyTile,
  FaqTile,
  FilesTile,
  FiltersTile,
  InviteTile,
  MetricsTile,
  NotificationsSettingsTile,
  PrioritiesTile,
  ProfileTile,
  ProjectSettingsTile,
  ReleaseTile,
  SecurityTile,
  ShortcutsTile,
  ShowcaseCard,
  StatusTile,
} from "@/components/theme/customize-tiles"
import { useThemeDraft } from "@/components/theme/theme-draft"
import { colorTokens, type ColorToken } from "@/lib/theme-preset"
import { cn } from "@/lib/utils"

const tokenLabels: Record<ColorToken, string> = {
  background: "Background",
  foreground: "Foreground",
  card: "Card",
  "card-foreground": "Card text",
  primary: "Primary",
  "primary-foreground": "Primary text",
  secondary: "Secondary",
  "secondary-foreground": "Secondary text",
  muted: "Muted",
  "muted-foreground": "Muted text",
  destructive: "Destructive",
  border: "Border",
  ring: "Ring",
}

const fontNames = {
  inter: "Inter",
  system: "System",
  sans: "Same as body",
  fraunces: "Fraunces",
  jetbrains: "JetBrains Mono",
} as const

function Section({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string
  title: string
  description: string
  children: ReactNode
}) {
  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          {eyebrow}
        </p>
        <h2 className="font-heading text-lg font-medium">{title}</h2>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      {children}
    </section>
  )
}

function ColorGrid() {
  const { preset, palette } = useThemeDraft()
  const colors = preset[palette]

  return (
    <div className="grid grid-cols-3 gap-x-3 gap-y-4 @lg:grid-cols-5 @4xl:grid-cols-7">
      {colorTokens.map((token) => (
        <div key={token} className="flex flex-col gap-2">
          <div
            className="h-9 rounded-lg ring-1 ring-border ring-inset"
            style={{ background: colors[token] }}
          />
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-xs font-medium">{tokenLabels[token]}</span>
            <span className="truncate font-mono text-xs text-muted-foreground">
              {colors[token]}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}

const typeScale = [
  { name: "Display", size: "text-5xl", sample: "Build calm interfaces", heading: true },
  { name: "Heading 1", size: "text-4xl", sample: "Rhythm and hierarchy", heading: true },
  { name: "Heading 2", size: "text-3xl", sample: "A steady grid for every page", heading: true },
  { name: "Heading 3", size: "text-2xl", sample: "Components that share one set of tokens", heading: true },
  { name: "Heading 4", size: "text-xl", sample: "Colors, radius, and shadow in one place", heading: true },
  { name: "Large", size: "text-lg", sample: "A strong body style keeps long-form content readable.", heading: false },
  { name: "Body", size: "text-base", sample: "Thoughtful spacing helps a paragraph scan quickly without feeling dense.", heading: false },
  { name: "Small", size: "text-sm", sample: "Labels, table cells, and helper text sit at this size.", heading: false },
  { name: "Caption", size: "text-xs", sample: "Timestamps, footnotes, and badges.", heading: false },
] as const

function TypeScale() {
  const { preset } = useThemeDraft()
  const headingFont = fontNames[preset.heading === "sans" ? preset.sans : preset.heading]

  return (
    <div className="flex flex-col">
      {typeScale.map((step) => (
        <div
          key={step.name}
          className="grid grid-cols-1 items-baseline gap-1 border-b border-border py-4 first:pt-0 last:border-0 @2xl:grid-cols-[10rem_1fr] @2xl:gap-6"
        >
          <div className="flex flex-col text-xs text-muted-foreground">
            <span className="font-medium text-foreground">{step.name}</span>
            <span className="font-mono text-xs">
              {step.size.replace("text-", "")} · {step.heading ? headingFont : fontNames[preset.sans]}
            </span>
          </div>
          <p
            className={cn(
              step.size,
              step.heading ? "font-heading font-medium tracking-tight" : "text-muted-foreground",
              step.name === "Large" && "text-foreground"
            )}
          >
            {step.sample}
          </p>
        </div>
      ))}
      <div className="grid grid-cols-1 items-baseline gap-1 pt-4 @2xl:grid-cols-[10rem_1fr] @2xl:gap-6">
        <div className="flex flex-col text-xs text-muted-foreground">
          <span className="font-medium text-foreground">Mono</span>
          <span className="font-mono text-xs">sm · {fontNames[preset.mono]}</span>
        </div>
        <p className="font-mono text-sm">npx @aloneday/planarui@latest add button</p>
      </div>
    </div>
  )
}

function Demo({
  title,
  docs,
  children,
}: {
  title: string
  description?: string
  docs: string
  children: ReactNode
  /**
   * Read by Masonry: "half" for tiles that need more room, "wide" for half
   * tiles that need the full width once there are two columns or fewer,
   * "full" for tables and boards.
   */
  size?: "half" | "wide" | "full"
}) {
  return (
    <ShowcaseCard title={title} docs={docs} center>
      {children}
    </ShowcaseCard>
  )
}

type Placed = { key: string; node: ReactNode }
type Segment = { columns: Placed[][]; half: Placed[][]; full: Placed[] }

/** Tallest first, each into the shortest column (LPT): the columns end close to level. */
function balance(tiles: Placed[], count: number, heights: Record<string, number>) {
  const columns: Placed[][] = Array.from({ length: count }, () => [])
  const totals = Array.from({ length: count }, () => 0)
  const ordered = [...tiles].sort((a, b) => (heights[b.key] ?? 300) - (heights[a.key] ?? 300))
  for (const tile of ordered) {
    const target = totals.indexOf(Math.min(...totals))
    columns[target].push(tile)
    totals[target] += (heights[tile.key] ?? 300) + 16
  }
  // Then moves and swaps between the tallest and shortest column while that narrows the gap.
  const h = (tile: Placed) => (heights[tile.key] ?? 300) + 16
  for (let pass = 0; pass < 40 && count > 1; pass++) {
    const tall = totals.indexOf(Math.max(...totals))
    const short = totals.indexOf(Math.min(...totals))
    const gap = totals[tall] - totals[short]
    let best = { gain: 0, a: -1, b: -1 }
    columns[tall].forEach((a, i) => {
      const moved = Math.abs(gap - 2 * h(a))
      if (gap - moved > best.gain) best = { gain: gap - moved, a: i, b: -1 }
      columns[short].forEach((b, j) => {
        const swapped = Math.abs(gap - 2 * (h(a) - h(b)))
        if (gap - swapped > best.gain) best = { gain: gap - swapped, a: i, b: j }
      })
    })
    if (best.gain < 8) break
    const [a] = columns[tall].splice(best.a, 1)
    totals[tall] -= h(a)
    if (best.b >= 0) {
      const [b] = columns[short].splice(best.b, 1)
      totals[short] -= h(b)
      columns[tall].push(b)
      totals[tall] += h(b)
    }
    columns[short].push(a)
    totals[short] += h(a)
  }
  return columns
}

function Tiles({
  columns,
  measure,
}: {
  columns: Placed[][]
  measure: (node: HTMLDivElement | null) => void
}) {
  return (
    <div className="flex items-start gap-4">
      {columns.map((column, index) => (
        <div key={index} className="flex min-w-0 flex-1 flex-col gap-4">
          {column.map((tile) => (
            <div key={tile.key} ref={measure} data-tile={tile.key}>
              {tile.node}
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

/**
 * Masonry that places each tile, from its measured height, in the shortest
 * column, so the columns end level. Between runs of tiles come breaks: tiles
 * with size="half" share a two-column masonry (half the width each), tiles
 * with size="full" span the whole width.
 */
function Masonry({ children }: { children: ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(0)
  const [heights, setHeights] = useState<Record<string, number>>({})
  const observer = useRef<ResizeObserver | null>(null)

  useEffect(() => {
    const element = containerRef.current
    if (!element) return
    const resize = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    resize.observe(element)
    return () => resize.disconnect()
  }, [])

  useEffect(() => {
    observer.current = new ResizeObserver((entries) => {
      setHeights((current) => {
        let next = current
        for (const entry of entries) {
          const target = entry.target as HTMLElement
          const key = target.dataset.tile
          // A tile that moved column is a new node: the old one reports 0 once it leaves.
          if (!target.isConnected) {
            observer.current?.unobserve(target)
            continue
          }
          if (!key) continue
          const height = Math.round(entry.contentRect.height)
          if (Math.abs((current[key] ?? -1) - height) > 1) {
            if (next === current) next = { ...current }
            next[key] = height
          }
        }
        return next
      })
    })
    document.querySelectorAll<HTMLElement>("[data-tile]").forEach((node) => observer.current?.observe(node))
    return () => observer.current?.disconnect()
  }, [])

  const measure = useCallback((node: HTMLDivElement | null) => {
    if (node) observer.current?.observe(node)
  }, [])

  const columnCount = width >= 900 ? 3 : width >= 620 ? 2 : 1
  const halfCount = Math.min(2, columnCount)

  const segments = useMemo(() => {
    const narrow: Placed[] = []
    const half: Placed[] = []
    const full: Placed[] = []
    Children.toArray(children).forEach((child, index) => {
      const key = isValidElement(child) && child.key != null ? String(child.key) : String(index)
      const size = isValidElement<{ size?: "half" | "wide" | "full" }>(child) ? child.props.size : undefined
      // With two columns or fewer, half is already a column: it joins the
      // masonry, and a wide tile takes the full width instead.
      const roomy = columnCount > halfCount
      const asHalf = (size === "half" || size === "wide") && roomy
      const asFull = size === "full" || (size === "wide" && !roomy)
      ;(asFull ? full : asHalf ? half : narrow).push({ key, node: child })
    })

    const breaks = 3
    const share = (list: Placed[], index: number) => {
      const per = Math.ceil(list.length / breaks)
      return list.slice(index * per, (index + 1) * per)
    }
    const perRun = Math.ceil(narrow.length / (breaks + 1))
    const result: Segment[] = []
    for (let run = 0; run <= breaks; run++) {
      result.push({
        columns: balance(narrow.slice(run * perRun, (run + 1) * perRun), columnCount, heights),
        half: run < breaks ? balance(share(half, run), halfCount, heights) : [],
        full: run < breaks ? share(full, run) : [],
      })
    }
    return result
  }, [children, columnCount, halfCount, heights])

  return (
    <div ref={containerRef} className="flex flex-col gap-4">
      {segments.map((segment, index) => (
        <div key={index} className="flex flex-col gap-4">
          <Tiles columns={segment.columns} measure={measure} />
          {segment.half.some((column) => column.length > 0) ? (
            <Tiles columns={segment.half} measure={measure} />
          ) : null}
          {segment.full.map((tile) => (
            <div key={tile.key}>{tile.node}</div>
          ))}
        </div>
      ))}
    </div>
  )
}

/** The Customize preview: tokens, a bento of the wide screens, then every component. */
export function CustomizePreview() {
  const { palette } = useThemeDraft()

  return (
    <div
      className={cn(
        "@container min-h-full w-full bg-background text-foreground",
        palette === "dark" ? "dark" : "light"
      )}
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-12 p-5 @3xl:p-8">
        <Section
          eyebrow="Foundations"
          title="Colors"
          description={`The ${palette} palette. Every component below reads these tokens.`}
        >
          <ColorGrid />
        </Section>

        <Section
          eyebrow="Foundations"
          title="Typography"
          description="The type scale with your heading, body, and mono fonts."
        >
          <TypeScale />
        </Section>

        <Section
          eyebrow="Components"
          title="Every component"
          description="As they sit in a real product. Wide screens take the full width."
        >
          <Masonry>
            <Demo title="Revenue" description="Desktop and mobile, last six months." docs="chart">
              <ChartBarPreview />
            </Demo>
            <MetricsTile />
            <Demo title="Server load" docs="gauge">
              <GaugeDemo />
            </Demo>
            <Demo title="Top pages" docs="bar-list">
              <BarListDemo />
            </Demo>
            <Demo title="Due date" docs="calendar">
              <CalendarPreview />
            </Demo>
            <InviteTile />
            <SecurityTile />
            <CommandTile />
            <BillingTile />
            <ReleaseTile />
            <ProfileTile />
            <Demo size="full" title="Releases" docs="data-table">
              <DataTableDemo />
            </Demo>
            <Demo size="half" title="Ask Planar" docs="chat">
              <ChatDemo />
            </Demo>
            <FiltersTile />
            <EditorTile />
            <Demo title="Checkout" docs="credit-card-input">
              <CreditCardInputDemo />
            </Demo>
            <ChangelogTile />
            <Demo size="half" title="Agent run" docs="plan">
              <PlanDemo />
            </Demo>
            <StatusTile />
            <Demo size="half" title="Comments" docs="comment-thread">
              <CommentThreadDemo />
            </Demo>
            <ProjectSettingsTile />
            <Demo size="half" title="Activity" docs="activity-feed">
              <ActivityFeedDemo />
            </Demo>
            <EmptyTile />
            <Demo size="full" title="Sprint board" docs="kanban">
              <KanbanDemo />
            </Demo>
            <Demo title="Notifications" docs="notification-center">
              <NotificationDemo />
            </Demo>
            <FaqTile />
            <Demo title="Reasoning" docs="reasoning">
              <ReasoningDemo />
            </Demo>
            <Demo title="Tool call" docs="tool">
              <ToolDemo />
            </Demo>
            <FilesTile />
            <Demo title="Usage" docs="usage-meter">
              <UsageMeterDemo />
            </Demo>
            <Demo size="half" title="API key" docs="api-key-field">
              <ApiKeyFieldDemo />
            </Demo>
            <PrioritiesTile />
            <Demo title="Getting started" docs="onboarding-checklist">
              <OnboardingChecklistDemo />
            </Demo>
            <NotificationsSettingsTile />
            <Demo title="Trip dates" docs="date-range-picker">
              <DateRangePickerDemo />
            </Demo>
            <Demo size="full" title="Roadmap" docs="gantt">
              <GanttDemo />
            </Demo>
            <Demo title="Deadline" docs="date-picker">
              <DatePickerPreview />
            </Demo>
            <Demo title="Assignees" docs="multi-select">
              <MultiSelectDemo />
            </Demo>
            <Demo title="Folder" docs="tree-select">
              <TreeSelectDemo />
            </Demo>
            <Demo size="half" title="Contact" docs="phone-input">
              <PhoneInputDemo />
            </Demo>
            <Demo title="Price" docs="currency-input">
              <CurrencyInputDemo />
            </Demo>
            <Demo size="wide" title="Backups" docs="cron-picker">
              <CronPickerDemo />
            </Demo>
            <Demo size="half" title="Environment" docs="key-value-editor">
              <KeyValueEditorDemo />
            </Demo>
            <Demo size="half" title="Upload assets" docs="file-upload">
              <FileUploadDemo />
            </Demo>
            <Demo size="wide" title="Prompt" docs="prompt-input">
              <PromptWithAttachmentsDemo />
            </Demo>
            <Demo size="half" title="Voice" docs="voice-input">
              <VoiceInputDemo />
            </Demo>
            <Demo size="half" title="Model" docs="model-selector">
              <ModelSelectorDemo />
            </Demo>
            <Demo size="full" title="Orders" docs="filter-bar">
              <FilterBarDemo />
            </Demo>
            <Demo title="Context window" docs="context">
              <ContextDemo />
            </Demo>
            <Demo size="half" title="Tasks" docs="task">
              <TaskDemo />
            </Demo>
            <Demo title="Queue" docs="queue">
              <QueueDemo />
            </Demo>
            <Demo title="Subagent" docs="subagent">
              <SubagentDemo />
            </Demo>
            <Demo title="Chain of thought" docs="chain-of-thought">
              <ChainOfThoughtDemo />
            </Demo>
            <Demo title="Confirmation" docs="confirmation">
              <ConfirmationDemo />
            </Demo>
            <Demo title="Checkpoint" docs="checkpoint">
              <CheckpointDemo />
            </Demo>
            <Demo size="half" title="Suggestions" docs="suggestion">
              <SuggestionDemo />
            </Demo>
            <Demo title="Sources" docs="sources">
              <SourcesDemo />
            </Demo>
            <Demo title="Citation" docs="inline-citation">
              <InlineCitationDemo />
            </Demo>
            <Demo title="Message" docs="message">
              <MessageDemo />
            </Demo>
            <Demo size="full" title="Schedule" docs="event-calendar">
              <EventCalendarDemo />
            </Demo>
            <Demo title="Attachments" docs="attachment">
              <AttachmentDemo />
            </Demo>
            <Demo size="half" title="Trace" docs="trace">
              <TraceDemo />
            </Demo>
            <Demo title="Terminal" docs="terminal">
              <TerminalDemo />
            </Demo>
            <Demo size="half" title="Tests" docs="test-results">
              <TestResultsDemo />
            </Demo>
            <Demo size="half" title="Stack trace" docs="stack-trace">
              <StackTraceDemo />
            </Demo>
            <Demo size="half" title="Files" docs="file-tree">
              <FileTreeDemo />
            </Demo>
            <Demo size="half" title="Code" docs="code-block">
              <CodeBlockDemo />
            </Demo>
            <Demo size="full" title="Diff" docs="diff-viewer">
              <DiffViewerDemo />
            </Demo>
            <Demo size="half" title="Release notes" docs="markdown">
              <MarkdownDemo />
            </Demo>
            <Demo title="Reply" docs="mention-input">
              <MentionInputDemo />
            </Demo>
            <Demo title="Reaction" docs="emoji-picker">
              <EmojiPickerDemo />
            </Demo>
            <Demo size="half" title="Contributions" docs="heatmap">
              <HeatmapDemo />
            </Demo>
            <Demo title="Rename" docs="inline-edit">
              <InlineEditDemo />
            </Demo>
            <Demo size="half" title="Selection" docs="selection-bar">
              <SelectionBarDemo />
            </Demo>
            <Demo title="Shortcuts" docs="keyboard-shortcuts-dialog">
              <KeyboardShortcutsDialogDemo />
            </Demo>
            <ShortcutsTile />
            <Demo title="Signature" docs="signature-pad">
              <SignaturePadDemo />
            </Demo>
            <Demo title="Avatar" docs="image-cropper">
              <ImageCropperDemo />
            </Demo>
            <Demo title="Podcast" docs="audio-player">
              <AudioPlayerDemo />
            </Demo>
            <Demo title="Before and after" docs="comparison-slider">
              <ComparisonSliderDemo />
            </Demo>
            <Demo title="Video" docs="video">
              <VideoDemo />
            </Demo>
            <Demo title="Gallery" docs="image-gallery">
              <ImageGalleryDemo />
            </Demo>
            <Demo size="half" title="Lightbox" docs="lightbox">
              <LightboxDemo />
            </Demo>
            <Demo size="half" title="Budget" docs="tree-table">
              <TreeTableDemo />
            </Demo>
            <Demo size="half" title="Slides" docs="carousel">
              <CarouselPreview />
            </Demo>
            <Demo title="Share" docs="qr-code">
              <QrCodeDemo />
            </Demo>
            <Demo size="half" title="Live counter" docs="number-ticker">
              <NumberTickerDemo />
            </Demo>
            <Demo size="half" title="Trend" docs="sparkline">
              <SparklineDemo />
            </Demo>
            <Demo title="Updated" docs="relative-time">
              <RelativeTimeDemo />
            </Demo>
            <Demo size="half" title="Long list" docs="virtual-list">
              <VirtualListDemo />
            </Demo>
            <Demo size="half" title="Permissions" docs="transfer-list">
              <TransferListDemo />
            </Demo>
            <Demo title="Product tour" docs="tour">
              <TourDemo />
            </Demo>
            <Demo size="wide" title="Dock" docs="dock">
              <DockDemo />
            </Demo>
            <Demo title="Article" docs="typography">
              <TypographyPreview />
            </Demo>
            <CustomersTile />
            <Demo size="half" title="Uptime" docs="uptime-bar">
              <UptimeBarDemo />
            </Demo>
            <DangerTile />
          </Masonry>
        </Section>
      </div>
    </div>
  )
}
