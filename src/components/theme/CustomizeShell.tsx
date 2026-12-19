"use client"

import type { CSSProperties, ReactNode } from "react"
import {
  CheckIcon,
  CopyIcon,
  DownloadIcon,
  Link2Icon,
  MoonIcon,
  RotateCcwIcon,
  SunIcon,
} from "lucide-react"

import { DocsHeader } from "@/components/docs/DocsHeader"
import {
  Choice,
  PresetSwatch,
  Range,
  colorGroups,
  colorLabels,
  shadowOptions,
} from "@/components/theme/ThemeControls"
import { ThemeDraftProvider, useThemeDraft } from "@/components/theme/theme-draft"
import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { CodeBlock } from "@/components/ui/CodeBlock"
import { ColorPicker } from "@/components/ui/ColorPicker"
import { CopyButton } from "@/components/ui/CopyButton"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/Dialog"
import { Input } from "@/components/ui/Input"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/InputGroup"
import { Label } from "@/components/ui/Label"
import { Separator } from "@/components/ui/Separator"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarPanel,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/Sidebar"
import { Switch } from "@/components/ui/Switch"
import { Toggle } from "@/components/ui/Toggle"
import { ToggleGroup } from "@/components/ui/ToggleGroup"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/Tooltip"
import {
  PRESET_COMMAND,
  encodePreset,
  isSamePreset,
  themePresets,
  type ColorToken,
} from "@/lib/theme-preset"
import { useCopy } from "@/lib/use-copy"

function useActivePreset() {
  const { preset } = useThemeDraft()
  return themePresets.find((item) => isSamePreset(preset, item.preset))
}

function downloadCss(css: string) {
  const blob = new Blob([css], { type: "text/css" })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = "planar-preset.css"
  link.click()
  URL.revokeObjectURL(url)
}

function SidebarCard({ children }: { children: ReactNode }) {
  return (
    <div className="mx-2 flex flex-col rounded-xl bg-background ring-1 ring-border">
      {children}
    </div>
  )
}

function ColorRow({ token }: { token: ColorToken }) {
  const { preset, palette, updateColor } = useThemeDraft()
  const value = preset[palette][token]

  return (
    <div className="flex h-10 items-center gap-2.5 px-2.5">
      <ColorPicker
        value={value}
        aria-label={colorLabels[token]}
        onValueChange={(next) => updateColor(token, next)}
        className="size-5"
      />
      <span className="min-w-0 flex-1 truncate text-xs">{colorLabels[token]}</span>
      <Input
        value={value}
        aria-label={`${colorLabels[token]} value`}
        spellCheck={false}
        className="h-6 w-[5.5rem] px-2 font-mono text-xs"
        onChange={(event) => updateColor(token, event.target.value)}
      />
    </div>
  )
}

function CustomizeSidebar() {
  const { preset, setPreset, palette, reset } = useThemeDraft()

  return (
    <Sidebar variant="inset-panel" collapsible="offcanvas">
      <SidebarHeader className="px-4 pt-4 pb-2">
        <div className="flex items-start justify-between gap-2">
          <div className="flex min-w-0 flex-col gap-0.5">
            <p className="text-sm font-medium text-foreground">Theme studio</p>
            <p className="text-xs text-muted-foreground">
              Tune the tokens, then export a preset.
            </p>
          </div>
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  type="button"
                  size="icon-xs"
                  variant="ghost"
                  aria-label="Reset to default"
                  onClick={reset}
                />
              }
            >
              <RotateCcwIcon />
            </TooltipTrigger>
            <TooltipContent>Reset to default</TooltipContent>
          </Tooltip>
        </div>
      </SidebarHeader>

      <SidebarContent className="pb-4">
        <SidebarGroup>
          <SidebarGroupLabel>Presets</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {themePresets.map((item) => {
                const active = isSamePreset(preset, item.preset)
                return (
                  <SidebarMenuItem key={item.id}>
                    <SidebarMenuButton
                      isActive={active}
                      aria-pressed={active}
                      onClick={() => setPreset(item.preset)}
                    >
                      <PresetSwatch preset={item.preset} palette={palette} />
                      <span className="flex-1">{item.name}</span>
                      {active ? <CheckIcon className="size-3.5 text-muted-foreground" /> : null}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>
            Colors
            <Badge variant="outline" className="ms-auto normal-case tracking-normal">
              {palette === "dark" ? "Dark" : "Light"}
            </Badge>
          </SidebarGroupLabel>
          <SidebarGroupContent className="flex flex-col gap-3">
            {colorGroups.map((group) => (
              <div key={group.id} className="flex flex-col gap-1.5">
                <p className="px-3 text-xs text-muted-foreground">{group.title}</p>
                <SidebarCard>
                  {group.tokens.map((token, index) => (
                    <div key={token}>
                      {index > 0 ? <Separator /> : null}
                      <ColorRow token={token} />
                    </div>
                  ))}
                </SidebarCard>
              </div>
            ))}
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Typography</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarCard>
              <div className="flex flex-col gap-3 p-3">
                <Choice
                  id="customize-sans"
                  label="Body"
                  value={preset.sans}
                  options={[
                    ["inter", "Inter"],
                    ["system", "System"],
                  ]}
                  onChange={(value) => {
                    if (value === "inter" || value === "system") {
                      setPreset((current) => ({ ...current, sans: value }))
                    }
                  }}
                />
                <Choice
                  id="customize-heading"
                  label="Heading"
                  value={preset.heading}
                  options={[
                    ["sans", "Same as body"],
                    ["fraunces", "Fraunces"],
                  ]}
                  onChange={(value) => {
                    if (value === "sans" || value === "fraunces") {
                      setPreset((current) => ({ ...current, heading: value }))
                    }
                  }}
                />
                <Choice
                  id="customize-mono"
                  label="Mono"
                  value={preset.mono}
                  options={[
                    ["jetbrains", "JetBrains Mono"],
                    ["system", "System mono"],
                  ]}
                  onChange={(value) => {
                    if (value === "jetbrains" || value === "system") {
                      setPreset((current) => ({ ...current, mono: value }))
                    }
                  }}
                />
              </div>
              <Separator />
              <div className="p-3">
                <Range
                  label="Base font size"
                  display={`${preset.fontSize}px`}
                  min={14}
                  max={20}
                  step={1}
                  value={preset.fontSize}
                  onChange={(fontSize) => setPreset((current) => ({ ...current, fontSize }))}
                />
              </div>
            </SidebarCard>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Shape</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarCard>
              <div className="p-3">
                <Range
                  label="Radius"
                  display={`${preset.radius.toFixed(3)}rem`}
                  min={0}
                  max={1.5}
                  step={0.025}
                  value={preset.radius}
                  onChange={(radius) => setPreset((current) => ({ ...current, radius }))}
                />
              </div>
              <Separator />
              <Label className="flex items-center justify-between gap-3 p-3 text-xs font-normal">
                <span className="flex flex-col gap-0.5">
                  <span className="text-foreground">Pill buttons and badges</span>
                  <span className="text-muted-foreground">Fully round, whatever the radius.</span>
                </span>
                <Switch
                  checked={preset.shape === "pill"}
                  onCheckedChange={(checked) =>
                    setPreset((current) => {
                      const { shape: _shape, ...rest } = current
                      return checked ? { ...rest, shape: "pill" } : rest
                    })
                  }
                />
              </Label>
              <Separator />
              <div className="flex flex-col gap-2 p-3">
                <span className="text-xs text-muted-foreground">Shadow</span>
                <ToggleGroup
                  aria-label="Shadow"
                  value={[preset.shadow]}
                  onValueChange={(next) => {
                    const shadow = shadowOptions.find(([option]) => option === next[0])?.[0]
                    if (shadow) setPreset((current) => ({ ...current, shadow }))
                  }}
                  className="grid w-full grid-cols-3"
                >
                  {shadowOptions.map(([option, text]) => (
                    <Toggle key={option} value={option}>
                      {text}
                    </Toggle>
                  ))}
                </ToggleGroup>
              </div>
            </SidebarCard>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  )
}

function ExportDialog() {
  const { css } = useThemeDraft()
  const { copied, copy } = useCopy()

  return (
    <Dialog>
      <DialogTrigger render={<Button type="button" size="sm" />}>
        <DownloadIcon />
        Export
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Export the preset</DialogTitle>
          <DialogDescription>
            Download planar-preset.css and apply it with the CLI, or paste the CSS into
            globals.css.
          </DialogDescription>
        </DialogHeader>
        <InputGroup>
          <InputGroupInput
            readOnly
            value={PRESET_COMMAND}
            aria-label="CLI preset command"
            className="font-mono text-xs text-muted-foreground"
          />
          <InputGroupAddon align="end" className="pe-1">
            <CopyButton value={PRESET_COMMAND} size="icon-xs" aria-label="Copy the command" />
          </InputGroupAddon>
        </InputGroup>
        <CodeBlock title="planar-preset.css" code={css} lineNumbers maxHeight="45vh" />
        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => downloadCss(css)}>
            <DownloadIcon />
            Download
          </Button>
          <Button type="button" onClick={() => copy(css)}>
            {copied ? <CheckIcon /> : <CopyIcon />}
            {copied ? "Copied" : "Copy CSS"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function CustomizeToolbar() {
  const { preset, palette, setPalette } = useThemeDraft()
  const active = useActivePreset()
  const { copied, copy } = useCopy()

  function share() {
    const url = new URL(window.location.href)
    url.searchParams.set("preset", encodePreset(preset))
    window.history.replaceState(null, "", `${url.pathname}${url.search}`)
    void copy(url.toString())
  }

  return (
    <header className="flex h-12 shrink-0 items-center justify-between gap-2 px-3">
      <div className="flex min-w-0 items-center gap-2">
        <Tooltip>
          <TooltipTrigger render={<SidebarTrigger size="icon-sm" />} />
          <TooltipContent>Toggle controls</TooltipContent>
        </Tooltip>
        <Separator orientation="vertical" className="h-4 self-center" />
        <h1 className="truncate text-sm font-medium">Customize</h1>
        <Badge variant="secondary">{active?.name ?? "Custom"}</Badge>
      </div>

      <div className="flex items-center gap-1.5">
        <ToggleGroup
          aria-label="Preview mode"
          value={[palette]}
          onValueChange={(next) => {
            const mode = next[0]
            if (mode === "light" || mode === "dark") setPalette(mode)
          }}
        >
          <Toggle value="light" aria-label="Light">
            <SunIcon />
          </Toggle>
          <Toggle value="dark" aria-label="Dark">
            <MoonIcon />
          </Toggle>
        </ToggleGroup>
        <Tooltip>
          <TooltipTrigger
            render={
              <Button
                type="button"
                size="icon-sm"
                variant="ghost"
                aria-label="Copy a share link"
                onClick={share}
              />
            }
          >
            {copied ? <CheckIcon /> : <Link2Icon />}
          </TooltipTrigger>
          <TooltipContent>{copied ? "Link copied" : "Copy a share link"}</TooltipContent>
        </Tooltip>
        <ExportDialog />
      </div>
    </header>
  )
}

export function CustomizeShell({ children }: { children: ReactNode }) {
  return (
    <ThemeDraftProvider>
      <div className="flex h-dvh flex-col overflow-hidden bg-background">
        <DocsHeader sticky={false} />
        <SidebarProvider
          className="h-auto min-h-0 flex-1 overflow-hidden"
          style={{ "--sidebar-width": "19rem" } as CSSProperties}
        >
          <CustomizeSidebar />
          <SidebarInset id="content" className="overflow-hidden">
            <CustomizeToolbar />
            <SidebarPanel>{children}</SidebarPanel>
          </SidebarInset>
        </SidebarProvider>
      </div>
    </ThemeDraftProvider>
  )
}
