"use client"

import Link from "next/link"
import { useState, type ReactNode } from "react"
import {
  ArrowUpRightIcon,
  BoldIcon,
  CalendarClockIcon,
  CheckIcon,
  CreditCardIcon,
  FileIcon,
  FileTextIcon,
  FolderIcon,
  GitBranchIcon,
  InboxIcon,
  InfoIcon,
  ItalicIcon,
  LinkIcon,
  ListIcon,
  LockIcon,
  MailIcon,
  PackageIcon,
  SearchIcon,
  ShieldCheckIcon,
  SparklesIcon,
  UnderlineIcon,
  UserPlusIcon,
} from "lucide-react"

import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@/components/ui/Accordion"
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/AlertDialog"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/Alert"
import { AspectRatio } from "@/components/ui/AspectRatio"
import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
} from "@/components/ui/Autocomplete"
import { Avatar, AvatarFallback } from "@/components/ui/Avatar"
import { AvatarGroup, AvatarGroupCount } from "@/components/ui/AvatarGroup"
import { Badge } from "@/components/ui/Badge"
import {
  Banner,
  BannerAction,
  BannerClose,
  BannerContent,
  BannerDescription,
  BannerIndicator,
  BannerTitle,
} from "@/components/ui/Banner"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/Breadcrumb"
import { Button } from "@/components/ui/Button"
import { ButtonGroup } from "@/components/ui/ButtonGroup"
import {
  Card,
  CardAction,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from "@/components/ui/Card"
import { Callout, CalloutIcon, CalloutText } from "@/components/ui/Callout"
import { Checkbox } from "@/components/ui/Checkbox"
import { CheckboxGroup } from "@/components/ui/CheckboxGroup"
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "@/components/ui/Collapsible"
import { ColorPicker } from "@/components/ui/ColorPicker"
import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/Combobox"
import {
  Command,
  CommandEmpty,
  CommandFooter,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@/components/ui/Command"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/components/ui/ContextMenu"
import { CopyButton } from "@/components/ui/CopyButton"
import {
  DataList,
  DataListItem,
  DataListLabel,
  DataListValue,
} from "@/components/ui/DataList"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/Dialog"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerPopup,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/Drawer"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/DropdownMenu"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/Empty"
import { Field, FieldControl, FieldDescription, FieldLabel } from "@/components/ui/Field"
import { Fieldset, FieldsetLegend } from "@/components/ui/Fieldset"
import { Form } from "@/components/ui/Form"
import { Input } from "@/components/ui/Input"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/InputGroup"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@/components/ui/Item"
import { Kbd, KbdGroup } from "@/components/ui/Kbd"
import { Label } from "@/components/ui/Label"
import { Marquee } from "@/components/ui/Marquee"
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@/components/ui/Menu"
import { Menubar } from "@/components/ui/Menubar"
import { Meter } from "@/components/ui/Meter"
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from "@/components/ui/NumberField"
import { OTPField, OTPFieldInput, OTPFieldSeparator } from "@/components/ui/OTPField"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/Pagination"
import { PasswordInput } from "@/components/ui/PasswordInput"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/Popover"
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardTrigger,
} from "@/components/ui/PreviewCard"
import { Progress } from "@/components/ui/Progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/RadioGroup"
import { Rating } from "@/components/ui/Rating"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/Resizable"
import { ScrollArea } from "@/components/ui/ScrollArea"
import { SearchInput } from "@/components/ui/SearchInput"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select"
import { Separator } from "@/components/ui/Separator"
import { Skeleton } from "@/components/ui/Skeleton"
import { Slider } from "@/components/ui/Slider"
import { SortableList } from "@/components/ui/SortableList"
import { Sparkline } from "@/components/ui/Sparkline"
import { Spinner } from "@/components/ui/Spinner"
import { SplitButton, SplitButtonAction, SplitButtonMenu } from "@/components/ui/SplitButton"
import { Stack } from "@/components/ui/Stack"
import { Stat, StatDelta, StatLabel, StatValue } from "@/components/ui/Stat"
import {
  Stepper,
  StepperContent,
  StepperDescription,
  StepperIndicator,
  StepperItem,
  StepperTitle,
} from "@/components/ui/Stepper"
import { Switch } from "@/components/ui/Switch"
import { Tabs, TabsIndicator, TabsList, TabsTab } from "@/components/ui/Tabs"
import { TagInput } from "@/components/ui/TagInput"
import { Textarea } from "@/components/ui/Textarea"
import { TimePicker } from "@/components/ui/TimePicker"
import {
  Timeline,
  TimelineContent,
  TimelineDescription,
  TimelineItem,
  TimelineMarker,
  TimelineSeparator,
  TimelineTime,
  TimelineTitle,
} from "@/components/ui/Timeline"
import { useToastManager } from "@/components/ui/Toast"
import { Toggle } from "@/components/ui/Toggle"
import { ToggleGroup } from "@/components/ui/ToggleGroup"
import { Toolbar, ToolbarButton, ToolbarSeparator } from "@/components/ui/Toolbar"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/Tooltip"
import { TreeView, type TreeItem } from "@/components/ui/TreeView"
import { cn } from "@/lib/utils"

/**
 * The frame of every Customize tile: an inset Card with the title on the
 * grey header, the body in a CardPanel, and a link to the docs in the footer.
 */
export function ShowcaseCard({
  title,
  action,
  docs,
  center = false,
  panelClassName,
  children,
}: {
  title: string
  action?: ReactNode
  /** Component slug under /docs/components. */
  docs: string
  /** Centers the body horizontally at its own width. */
  center?: boolean
  panelClassName?: string
  children: ReactNode
}) {
  return (
    <Card variant="inset" className="min-w-0">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {action ? <CardAction>{action}</CardAction> : null}
      </CardHeader>
      <CardPanel className={cn("min-w-0", center && "items-center justify-center", panelClassName)}>
        {center ? <div className="w-fit max-w-full min-w-0">{children}</div> : children}
      </CardPanel>
      <CardFooter>
        <Link
          href={`/docs/components/${docs}`}
          className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
        >
          View the docs
          <ArrowUpRightIcon className="size-3.5" />
        </Link>
      </CardFooter>
    </Card>
  )
}

function Tile({
  title,
  description,
  action,
  docs,
  children,
  footer,
}: {
  title: string
  description?: string
  action?: ReactNode
  docs: string
  children: ReactNode
  footer?: ReactNode
}) {
  return (
    <ShowcaseCard title={title} action={action} docs={docs}>
      {description ? <p className="text-sm text-muted-foreground">{description}</p> : null}
      {children}
      {footer ? <div className="flex items-center gap-2">{footer}</div> : null}
    </ShowcaseCard>
  )
}

export function InviteTile() {
  return (
    <Tile docs="dialog"
      title="Invite your team"
      description="Teammates get access to every project."
      action={
        <AvatarGroup aria-label="Members">
          <Avatar>
            <AvatarFallback>EB</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>MK</AvatarFallback>
          </Avatar>
          <AvatarGroupCount count={5} />
        </AvatarGroup>
      }
    >
      <Form className="flex flex-col gap-3" onFormSubmit={() => undefined}>
        <Field name="email">
          <FieldLabel>Email</FieldLabel>
          <FieldControl type="email" placeholder="name@company.com" />
        </Field>
        <Field>
          <FieldLabel>Role</FieldLabel>
          <Select
            defaultValue="editor"
            items={[
              { value: "viewer", label: "Viewer" },
              { value: "editor", label: "Editor" },
              { value: "admin", label: "Admin" },
            ]}
          >
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="viewer">Viewer</SelectItem>
              <SelectItem value="editor">Editor</SelectItem>
              <SelectItem value="admin">Admin</SelectItem>
            </SelectContent>
          </Select>
        </Field>
        <Dialog>
          <DialogTrigger render={<Button type="button" />}>
            <UserPlusIcon />
            Send invite
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Invite sent</DialogTitle>
              <DialogDescription>
                We emailed a link that stays valid for seven days.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose render={<Button variant="outline" />}>Invite another</DialogClose>
              <DialogClose render={<Button />}>Done</DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </Form>
    </Tile>
  )
}

export function SecurityTile() {
  return (
    <Tile docs="otp-field"
      title="Two-step verification"
      description="Enter the code from your authenticator app."
      action={<Badge color="jade">Recommended</Badge>}
      footer={
        <>
          <Button variant="ghost" className="flex-1">
            Use a backup code
          </Button>
          <Button className="flex-1">Verify</Button>
        </>
      }
    >
      <OTPField length={6} aria-label="Verification code">
        <OTPFieldInput />
        <OTPFieldInput />
        <OTPFieldInput />
        <OTPFieldSeparator />
        <OTPFieldInput />
        <OTPFieldInput />
        <OTPFieldInput />
      </OTPField>
      <Field>
        <FieldLabel>Current password</FieldLabel>
        <PasswordInput placeholder="Password" aria-label="Current password" />
      </Field>
      <Label className="flex items-center justify-between gap-3 font-normal">
        Remember this device
        <Switch defaultChecked />
      </Label>
      <Callout>
        <CalloutIcon>
          <ShieldCheckIcon />
        </CalloutIcon>
        <CalloutText>Codes refresh every 30 seconds.</CalloutText>
      </Callout>
    </Tile>
  )
}

export function BillingTile() {
  return (
    <Tile docs="radio-group"
      title="Plan"
      description="Pick a plan and the number of seats."
      footer={
        <>
          <span className="flex-1 text-sm text-muted-foreground">$96 / month</span>
          <Button>
            <CreditCardIcon />
            Upgrade
          </Button>
        </>
      }
    >
      <RadioGroup defaultValue="pro" aria-label="Plan" className="gap-2">
        {[
          ["starter", "Starter", "For side projects", "$0"],
          ["pro", "Pro", "For growing teams", "$12"],
          ["scale", "Scale", "SSO and audit log", "$32"],
        ].map(([value, name, detail, price]) => (
          <Label
            key={value}
            className="flex items-center gap-3 rounded-xl border border-border p-3 font-normal has-data-checked:bg-muted"
          >
            <RadioGroupItem value={value} />
            <span className="flex flex-1 flex-col">
              <span className="text-sm font-medium">{name}</span>
              <span className="text-xs text-muted-foreground">{detail}</span>
            </span>
            <span className="text-sm tabular-nums">{price}</span>
          </Label>
        ))}
      </RadioGroup>
      <div className="flex items-center justify-between gap-3">
        <Label className="font-normal">Seats</Label>
        <NumberField defaultValue={8} min={1} aria-label="Seats">
          <NumberFieldGroup>
            <NumberFieldDecrement />
            <NumberFieldInput className="w-12" />
            <NumberFieldIncrement />
          </NumberFieldGroup>
        </NumberField>
      </div>
      <div className="flex flex-col gap-1.5">
        <div className="flex justify-between text-xs">
          <span className="text-muted-foreground">Seats used</span>
          <span className="tabular-nums">6 of 8</span>
        </div>
        <Meter value={75} aria-label="Seats used" />
      </div>
    </Tile>
  )
}

export function ProjectSettingsTile() {
  return (
    <Tile docs="tabs"
      title="Project settings"
      action={
        <SplitButton>
          <SplitButtonAction>Save</SplitButtonAction>
          <SplitButtonMenu label="More save options">
            <MenuItem>Save as draft</MenuItem>
            <MenuItem>Save and publish</MenuItem>
          </SplitButtonMenu>
        </SplitButton>
      }
    >
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#">Acme</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="#">Website</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Settings</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <Tabs defaultValue="general">
        <TabsList>
          <TabsIndicator />
          <TabsTab value="general">General</TabsTab>
          <TabsTab value="domains">Domains</TabsTab>
          <TabsTab value="members">Members</TabsTab>
        </TabsList>
      </Tabs>
      <Field>
        <FieldLabel>Project name</FieldLabel>
        <Input defaultValue="acme-website" />
        <FieldDescription>Used in URLs and the CLI.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Description</FieldLabel>
        <Textarea defaultValue="Marketing site and docs for Acme." />
      </Field>
      <Fieldset className="flex flex-col gap-2">
        <FieldsetLegend className="text-sm font-medium">Deploy previews</FieldsetLegend>
        <CheckboxGroup defaultValue={["prs"]} className="flex flex-col gap-2">
          <Label className="flex items-center gap-2 font-normal">
            <Checkbox value="prs" />
            Pull requests
          </Label>
          <Label className="flex items-center gap-2 font-normal">
            <Checkbox value="branches" />
            Every branch
          </Label>
        </CheckboxGroup>
      </Fieldset>
    </Tile>
  )
}

export function ReleaseTile() {
  return (
    <Tile docs="stepper" title="Release 2.4" description="Rolling out to all regions." action={<Badge color="indigo">In progress</Badge>}>
      <Stepper orientation="vertical">
        <StepperItem status="complete">
          <StepperIndicator>
            <CheckIcon />
          </StepperIndicator>
          <StepperContent>
            <StepperTitle>Build</StepperTitle>
            <StepperDescription>2 min 14 s</StepperDescription>
          </StepperContent>
        </StepperItem>
        <StepperItem status="current">
          <StepperIndicator>2</StepperIndicator>
          <StepperContent>
            <StepperTitle>Deploy</StepperTitle>
            <StepperDescription>Europe and US East</StepperDescription>
          </StepperContent>
        </StepperItem>
        <StepperItem>
          <StepperIndicator>3</StepperIndicator>
          <StepperContent>
            <StepperTitle>Verify</StepperTitle>
            <StepperDescription>Smoke tests</StepperDescription>
          </StepperContent>
        </StepperItem>
      </Stepper>
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between text-xs">
          <span className="flex items-center gap-2 text-muted-foreground">
            <Spinner />
            Deploying
          </span>
          <span className="tabular-nums">64%</span>
        </div>
        <Progress value={64} aria-label="Deploy progress" />
      </div>
    </Tile>
  )
}

export function ChangelogTile() {
  return (
    <Tile docs="timeline" title="Changelog">
      <Timeline>
        {[
          ["2026-12-16", "16 Dec", "Inset panel sidebar", "A header on the wash, the page as a card."],
          ["2026-12-02", "2 Dec", "Voice input orb", "A WebGL orb that follows the voice."],
          ["2026-11-20", "20 Nov", "Preset CLI", "Apply a Customize preset in one command."],
        ].map(([date, label, title, detail]) => (
          <TimelineItem key={date}>
            <TimelineSeparator />
            <TimelineMarker />
            <TimelineContent>
              <TimelineTitle>{title}</TimelineTitle>
              <TimelineTime dateTime={date}>{label}</TimelineTime>
              <TimelineDescription>{detail}</TimelineDescription>
            </TimelineContent>
          </TimelineItem>
        ))}
      </Timeline>
    </Tile>
  )
}

export function CommandTile() {
  return (
    <ShowcaseCard title="Command palette" docs="command" panelClassName="p-0 overflow-hidden">
      <Command>
        <CommandInput placeholder="Search or jump to…" />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Suggestions">
            <CommandItem>
              <SparklesIcon />
              Ask AI
              <CommandShortcut>⌘J</CommandShortcut>
            </CommandItem>
            <CommandItem>
              <FileTextIcon />
              New document
              <CommandShortcut>⌘N</CommandShortcut>
            </CommandItem>
            <CommandItem>
              <GitBranchIcon />
              Switch branch
            </CommandItem>
          </CommandGroup>
          <CommandGroup heading="Settings">
            <CommandItem>
              <UserPlusIcon />
              Invite people
            </CommandItem>
            <CommandItem>
              <CreditCardIcon />
              Billing
            </CommandItem>
          </CommandGroup>
        </CommandList>
        <CommandFooter>
          <span className="inline-flex items-center gap-1">
            <Kbd size="sm">↑</Kbd>
            <Kbd size="sm">↓</Kbd>
            Navigate
          </span>
          <span className="inline-flex items-center gap-1">
            <Kbd size="sm">↵</Kbd>
            Open
          </span>
        </CommandFooter>
      </Command>
    </ShowcaseCard>
  )
}

export function ProfileTile() {
  return (
    <Tile docs="data-list"
      title="Ada Lovelace"
      description="Engineering lead"
      action={
        <Avatar className="size-10">
          <AvatarFallback>AL</AvatarFallback>
        </Avatar>
      }
    >
      <DataList>
        <DataListItem align="center">
          <DataListLabel minWidth="5.5rem">Status</DataListLabel>
          <DataListValue>
            <Badge color="jade">Active</Badge>
          </DataListValue>
        </DataListItem>
        <DataListItem>
          <DataListLabel minWidth="5.5rem">Email</DataListLabel>
          <DataListValue>ada@planar.studio</DataListValue>
        </DataListItem>
        <DataListItem align="center">
          <DataListLabel minWidth="5.5rem">User ID</DataListLabel>
          <DataListValue className="flex items-center gap-1 font-mono text-xs">
            usr_8f2k91
            <CopyButton value="usr_8f2k91" size="icon-xs" variant="ghost" aria-label="Copy the ID" />
          </DataListValue>
        </DataListItem>
        <DataListItem>
          <DataListLabel minWidth="5.5rem">Rating</DataListLabel>
          <DataListValue>
            <Rating defaultValue={4} readOnly label="Peer rating" />
          </DataListValue>
        </DataListItem>
      </DataList>
      <div className="flex gap-2">
        <Tooltip>
          <TooltipTrigger render={<Button variant="outline" size="icon" aria-label="Send an email" />}>
            <MailIcon />
          </TooltipTrigger>
          <TooltipContent>Send an email</TooltipContent>
        </Tooltip>
        <Popover>
          <PopoverTrigger render={<Button variant="outline" className="flex-1" />}>
            Schedule a call
          </PopoverTrigger>
          <PopoverContent className="flex w-64 flex-col gap-3">
            <PopoverTitle>Pick a time</PopoverTitle>
            <PopoverDescription>Ada is free this afternoon.</PopoverDescription>
            <TimePicker defaultValue="14:30" aria-label="Call time" />
          </PopoverContent>
        </Popover>
      </div>
    </Tile>
  )
}

const frameworks = ["Next.js", "Astro", "Remix", "Nuxt", "SvelteKit", "Vite"]
const regions = ["Paris", "Frankfurt", "London", "New York", "Tokyo"]

export function FiltersTile() {
  return (
    <Tile docs="combobox" title="Filters" action={<Button variant="ghost" size="sm">Clear</Button>}>
      <SearchInput placeholder="Search projects" aria-label="Search projects" />
      <Field>
        <FieldLabel>Framework</FieldLabel>
        <Combobox items={frameworks} defaultValue="Next.js">
          <ComboboxInput placeholder="Choose a framework" />
          <ComboboxContent>
            <ComboboxList>
              {(item: string) => (
                <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </Field>
      <Field>
        <FieldLabel>Region</FieldLabel>
        <Autocomplete items={regions}>
          <AutocompleteInput placeholder="Type a city" />
          <AutocompleteContent>
            <AutocompleteList>
              {(item: string) => (
                <AutocompleteItem key={item} value={item}>
                  {item}
                </AutocompleteItem>
              )}
            </AutocompleteList>
          </AutocompleteContent>
        </Autocomplete>
      </Field>
      <Field>
        <FieldLabel>Tags</FieldLabel>
        <TagInput defaultValue={["marketing", "docs"]} placeholder="Add a tag" aria-label="Tags" />
      </Field>
      <div className="flex flex-col gap-2">
        <div className="flex justify-between text-xs">
          <span className="text-muted-foreground">Build minutes</span>
          <span className="tabular-nums">0 to 400</span>
        </div>
        <Slider defaultValue={[80, 320]} min={0} max={400} aria-label="Build minutes" />
      </div>
      <ToggleGroup defaultValue={["all"]} aria-label="Status" className="w-full">
        <Toggle value="all" className="flex-1">All</Toggle>
        <Toggle value="live" className="flex-1">Live</Toggle>
        <Toggle value="paused" className="flex-1">Paused</Toggle>
      </ToggleGroup>
    </Tile>
  )
}

export function EditorTile() {
  return (
    <ShowcaseCard title="Editor" docs="menubar" panelClassName="gap-0 p-0 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-2 py-1.5">
        <Menubar>
          <Menu>
            <MenuTrigger render={<Button variant="ghost" size="sm" />}>File</MenuTrigger>
            <MenuContent>
              <MenuItem>New page</MenuItem>
              <MenuItem>Duplicate</MenuItem>
              <MenuItem>Export as PDF</MenuItem>
            </MenuContent>
          </Menu>
          <Menu>
            <MenuTrigger render={<Button variant="ghost" size="sm" />}>Edit</MenuTrigger>
            <MenuContent>
              <MenuItem>Undo</MenuItem>
              <MenuItem>Redo</MenuItem>
            </MenuContent>
          </Menu>
          <Menu>
            <MenuTrigger render={<Button variant="ghost" size="sm" />}>View</MenuTrigger>
            <MenuContent>
              <MenuItem>Outline</MenuItem>
              <MenuItem>Focus mode</MenuItem>
            </MenuContent>
          </Menu>
        </Menubar>
        <Toolbar aria-label="Formatting">
          <ToolbarButton aria-label="Bold">
            <BoldIcon />
          </ToolbarButton>
          <ToolbarButton aria-label="Italic">
            <ItalicIcon />
          </ToolbarButton>
          <ToolbarButton aria-label="Underline">
            <UnderlineIcon />
          </ToolbarButton>
          <ToolbarSeparator />
          <ToolbarButton aria-label="Link">
            <LinkIcon />
          </ToolbarButton>
          <ToolbarButton aria-label="List">
            <ListIcon />
          </ToolbarButton>
        </Toolbar>
      </div>
      <ResizablePanelGroup className="h-56">
        <ResizablePanel defaultSize={35} minSize={25}>
          <ScrollArea className="h-full">
            <div className="flex flex-col gap-0.5 p-2 text-sm">
              {["Introduction", "Getting started", "Tokens", "Components", "Patterns", "Accessibility", "Changelog"].map(
                (page, index) => (
                  <span
                    key={page}
                    className={
                      index === 2
                        ? "rounded-lg bg-muted px-2 py-1 font-medium"
                        : "px-2 py-1 text-muted-foreground"
                    }
                  >
                    {page}
                  </span>
                )
              )}
            </div>
          </ScrollArea>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel>
          <div className="flex flex-col gap-2 p-4">
            <p className="font-heading text-lg font-medium">Tokens</p>
            <p className="text-sm text-muted-foreground">
              Every color, radius, and shadow is a CSS variable. Change one and the whole
              system follows.
            </p>
            <Skeleton className="h-3 w-4/5" />
            <Skeleton className="h-3 w-3/5" />
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </ShowcaseCard>
  )
}

export function EmptyTile() {
  return (
    <ShowcaseCard title="Releases" docs="empty">
      <Empty>
        <EmptyHeader>
          <EmptyMedia>
            <InboxIcon />
          </EmptyMedia>
          <EmptyTitle>No releases yet</EmptyTitle>
          <EmptyDescription>Tag a version and it will land here.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button size="sm">Create a release</Button>
        </EmptyContent>
      </Empty>
    </ShowcaseCard>
  )
}

export function StatusTile() {
  const toast = useToastManager()
  return (
    <Tile docs="banner" title="System status" action={<Badge color="jade">Operational</Badge>}>
      <Banner variant="new">
        <BannerIndicator />
        <BannerContent>
          <BannerTitle>Planar 1.7 is out</BannerTitle>
          <BannerDescription>Pill shapes and a new Customize.</BannerDescription>
        </BannerContent>
        <BannerAction>Read</BannerAction>
        <BannerClose />
      </Banner>
      <Alert>
        <InfoIcon />
        <AlertTitle>Scheduled maintenance</AlertTitle>
        <AlertDescription>Sunday 02:00 to 03:00 UTC. The API stays up.</AlertDescription>
      </Alert>
      <Button
        variant="outline"
        onClick={() =>
          toast.add({
            title: "Subscribed",
            description: "We will email you when the status changes.",
          })
        }
      >
        <MailIcon />
        Subscribe to updates
      </Button>
    </Tile>
  )
}

export function FaqTile() {
  return (
    <Tile docs="accordion" title="Questions">
      <Accordion defaultValue={["faq-1"]}>
        <AccordionItem value="faq-1">
          <AccordionTrigger>Can I use Planar in commercial work?</AccordionTrigger>
          <AccordionPanel>Yes. The components are MIT licensed.</AccordionPanel>
        </AccordionItem>
        <AccordionItem value="faq-2">
          <AccordionTrigger>Does it work with Vue?</AccordionTrigger>
          <AccordionPanel>Every component has a Vue port with the same API.</AccordionPanel>
        </AccordionItem>
        <AccordionItem value="faq-3">
          <AccordionTrigger>How do I update a component?</AccordionTrigger>
          <AccordionPanel>Run the CLI add command again. It shows a diff first.</AccordionPanel>
        </AccordionItem>
      </Accordion>
      <Collapsible>
        <CollapsibleTrigger render={<Button variant="ghost" size="sm" className="self-start" />}>
          Show the install command
        </CollapsibleTrigger>
        <CollapsiblePanel>
          <InputGroup className="mt-2">
            <InputGroupInput
              readOnly
              value="npx @aloneday/planarui@latest init"
              aria-label="Install command"
              className="font-mono text-xs"
            />
            <InputGroupAddon align="end" className="pe-1">
              <CopyButton value="npx @aloneday/planarui@latest init" size="icon-xs" aria-label="Copy" />
            </InputGroupAddon>
          </InputGroup>
        </CollapsiblePanel>
      </Collapsible>
    </Tile>
  )
}

const files: TreeItem[] = [
  {
    id: "src",
    label: "src",
    icon: <FolderIcon />,
    children: [
      {
        id: "components",
        label: "components",
        icon: <FolderIcon />,
        children: [
          { id: "button", label: "Button.tsx", icon: <FileIcon /> },
          { id: "card", label: "Card.tsx", icon: <FileIcon /> },
        ],
      },
      { id: "globals", label: "globals.css", icon: <FileIcon /> },
    ],
  },
  { id: "package", label: "package.json", icon: <FileIcon /> },
]

export function FilesTile() {
  return (
    <Tile docs="tree-view"
      title="Repository"
      description="Right-click a file for actions."
      action={
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline" size="sm" />}>
            <GitBranchIcon />
            main
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>main</DropdownMenuItem>
            <DropdownMenuItem>develop</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>New branch</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      }
    >
      <ContextMenu>
        <ContextMenuTrigger className="rounded-xl border border-dashed border-border p-1">
          <TreeView aria-label="Files" items={files} defaultExpanded={["src", "components"]} />
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem>Open</ContextMenuItem>
          <ContextMenuItem>Rename</ContextMenuItem>
          <ContextMenuSeparator />
          <ContextMenuItem>Delete</ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
      <p className="text-xs text-muted-foreground">
        Built on{" "}
        <PreviewCard>
          <PreviewCardTrigger href="https://base-ui.com" className="underline underline-offset-2">
            Base UI
          </PreviewCardTrigger>
          <PreviewCardContent className="w-64 text-sm">
            Unstyled, accessible components for building design systems.
          </PreviewCardContent>
        </PreviewCard>
        .
      </p>
    </Tile>
  )
}

const initialTasks = [
  { id: "a", title: "Ship the pill theme" },
  { id: "b", title: "Write the sidebar docs" },
  { id: "c", title: "Record the showcase" },
  { id: "d", title: "Reply to issues" },
]

export function PrioritiesTile() {
  const [tasks, setTasks] = useState(initialTasks)
  return (
    <Tile docs="sortable-list" title="Priorities" description="Drag to reorder.">
      <SortableList
        aria-label="Priorities"
        items={tasks}
        getKey={(task) => task.id}
        getLabel={(task) => task.title}
        onReorder={setTasks}
        renderItem={(task) => task.title}
      />
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink>1</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink isActive>2</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink>3</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationNext />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </Tile>
  )
}

export function MetricsTile() {
  return (
    <ShowcaseCard title="This week" docs="stat" panelClassName="grid grid-cols-2 gap-4">
        <Stat>
          <StatLabel>Weekly installs</StatLabel>
          <StatValue>12,480</StatValue>
          <StatDelta trend="up">+8.2%</StatDelta>
        </Stat>
        <Stat>
          <StatLabel>Bounce rate</StatLabel>
          <StatValue>31%</StatValue>
          <StatDelta trend="down" intent="positive">
            −2.4%
          </StatDelta>
        </Stat>
        <div className="col-span-2">
          <Sparkline data={[4, 6, 5, 8, 7, 10, 9, 12, 11, 14]} variant="bar" width="100%" height={48} />
        </div>
    </ShowcaseCard>
  )
}

export function NotificationsSettingsTile() {
  return (
    <Tile docs="item" title="Notifications">
      <ItemGroup>
        {[
          [MailIcon, "Email", "Mentions and replies", true],
          [CalendarClockIcon, "Digest", "Every Monday at 9:00", false],
          [PackageIcon, "Releases", "When a version ships", true],
        ].map(([Icon, title, detail, on], index) => {
          const IconComponent = Icon as typeof MailIcon
          return (
            <Stack key={title as string} gap="none">
              {index > 0 ? <ItemSeparator /> : null}
              <Item size="sm" className="px-0">
                <ItemMedia variant="icon">
                  <IconComponent />
                </ItemMedia>
                <ItemContent>
                  <ItemTitle>{title as string}</ItemTitle>
                  <ItemDescription>{detail as string}</ItemDescription>
                </ItemContent>
                <ItemActions>
                  <Switch defaultChecked={on as boolean} aria-label={title as string} />
                </ItemActions>
              </Item>
            </Stack>
          )
        })}
      </ItemGroup>
      <div className="flex items-center gap-3">
        <Label className="flex-1 font-normal">Label color</Label>
        <ColorPicker defaultValue="#5877f7" aria-label="Label color" className="size-7" />
      </div>
    </Tile>
  )
}

export function DangerTile() {
  return (
    <Tile docs="alert-dialog" title="Danger zone" description="These actions affect every member.">
      <Item variant="outline">
        <ItemMedia variant="icon">
          <LockIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Archive project</ItemTitle>
          <ItemDescription>Read only, can be restored.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Drawer>
            <DrawerTrigger render={<Button variant="outline" size="sm" />}>Archive</DrawerTrigger>
            <DrawerPopup>
              <DrawerContent className="flex flex-col gap-2">
                <DrawerTitle>Archive acme-website?</DrawerTitle>
                <DrawerDescription>Deploys stop and the project becomes read only.</DrawerDescription>
                <ButtonGroup className="mt-2 self-end">
                  <DrawerClose render={<Button variant="outline" />}>Cancel</DrawerClose>
                  <DrawerClose render={<Button />}>Archive</DrawerClose>
                </ButtonGroup>
              </DrawerContent>
            </DrawerPopup>
          </Drawer>
        </ItemActions>
      </Item>
      <AlertDialog>
        <AlertDialogTrigger render={<Button variant="destructive" />}>Delete project</AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete acme-website?</AlertDialogTitle>
            <AlertDialogDescription>
              Its deploys, domains, and history are removed. This cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogClose render={<Button variant="outline" />}>Cancel</AlertDialogClose>
            <AlertDialogClose render={<Button variant="destructive" />}>Delete</AlertDialogClose>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Tile>
  )
}

const logos = ["Northwind", "Globex", "Initech", "Umbrella", "Hooli", "Stark", "Wayne"]

export function CustomersTile() {
  return (
    <ShowcaseCard title="Trusted by product teams" docs="marquee" panelClassName="overflow-hidden px-0">
      <Marquee aria-label="Customers">
        {logos.map((logo) => (
          <span key={logo} className="px-6 font-heading text-lg font-medium text-muted-foreground">
            {logo}
          </span>
        ))}
      </Marquee>
      <div className="px-4">
        <AspectRatio ratio={16 / 9} className="overflow-hidden rounded-xl bg-muted">
          <div className="flex size-full flex-col justify-end gap-1 bg-linear-to-br from-primary/20 via-muted to-muted p-4">
            <span className="text-xs text-muted-foreground">Case study</span>
            <span className="font-heading text-lg font-medium">How Globex shipped 3× faster</span>
          </div>
        </AspectRatio>
      </div>
    </ShowcaseCard>
  )
}

export function ShortcutsTile() {
  return (
    <Tile docs="kbd" title="Keyboard">
      <div className="flex flex-col gap-2 text-sm">
        {[
          ["Search", ["⌘", "K"]],
          ["New page", ["⌘", "N"]],
          ["Toggle sidebar", ["⌘", "B"]],
        ].map(([label, keys]) => (
          <div key={label as string} className="flex items-center justify-between">
            <span className="text-muted-foreground">{label as string}</span>
            <KbdGroup>
              {(keys as string[]).map((key) => (
                <Kbd key={key}>{key}</Kbd>
              ))}
            </KbdGroup>
          </div>
        ))}
      </div>
      <Separator />
      <InputGroup>
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
        <InputGroupInput placeholder="Find a shortcut" aria-label="Find a shortcut" />
      </InputGroup>
    </Tile>
  )
}
