"use client";

import * as React from "react";
import {
  BookOpenIcon,
  LayersIcon,
  MessageSquareIcon,
  PaperclipIcon,
  PlusIcon,
  SettingsIcon,
  Share2Icon,
  SparklesIcon,
  ThumbsUpIcon,
  CopyIcon,
  RefreshCwIcon,
} from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import {
  Message,
  MessageActions,
  MessageAvatar,
  MessageBody,
  MessageContent,
  MessageMeta,
} from "@/components/ui/Message";
import { ModelSelector } from "@/components/ui/ModelSelector";
import {
  PromptInput,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputToolbar,
} from "@/components/ui/PromptInput";
import {
  Reasoning,
  ReasoningContent,
  ReasoningTrigger,
} from "@/components/ui/Reasoning";
import { Separator } from "@/components/ui/Separator";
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
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarPanel,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/Sidebar";
import { Sources } from "@/components/ui/Sources";
import { Suggestion, Suggestions } from "@/components/ui/Suggestion";
import { Task, TaskFile, TaskItem } from "@/components/ui/Task";
import {
  Tool,
  ToolContent,
  ToolInput,
  ToolOutput,
  ToolTrigger,
} from "@/components/ui/Tool";
import { cn } from "@/lib/utils";

const history = [
  {
    group: "Today",
    items: ["Semantic tokens for cards", "Billing settings layout", "Dark-mode contrast audit"],
  },
  {
    group: "Yesterday",
    items: ["Base UI focus traps", "Table loading states"],
  },
  {
    group: "Previous 7 days",
    items: ["Sidebar inset variant", "Radius scale"],
  },
];

const MODELS = [
  { value: "pro", label: "Planar Pro 2.5", description: "Balanced reasoning for architecture and code" },
  { value: "flash", label: "Planar Flash", description: "Low-latency UI generation and refactors" },
];

const SUGGESTIONS = [
  "Audit our dark-mode contrast tokens",
  "Generate a billing settings layout",
];

const noop = () => {};
const REDUCED = "(prefers-reduced-motion: reduce)";

/** Beats of the loop, in ms from the start: when each part of the reply appears. */
const BEATS = { think: 500, task: 2600, tool: 4300, answer: 5800, reset: 12500 };

const appear =
  "motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-2 motion-safe:duration-500";

/**
 * An AI workspace laid out as a dashboard: an inset-panel sidebar with the
 * conversation history, and the active conversation in the centre. The reply
 * streams in on a loop: reasoning, a task, a tool call, then the answer.
 */
export function AiDashboardShot({ className }: { className?: string }) {
  const [stage, setStage] = React.useState(0);
  const [model, setModel] = React.useState("pro");
  const [effort, setEffort] = React.useState("medium");

  React.useEffect(() => {
    if (window.matchMedia(REDUCED).matches) {
      const id = window.setTimeout(() => setStage(4), 0);
      return () => window.clearTimeout(id);
    }
    let timers: number[] = [];
    const run = () => {
      setStage(0);
      timers = [
        window.setTimeout(() => setStage(1), BEATS.think),
        window.setTimeout(() => setStage(2), BEATS.task),
        window.setTimeout(() => setStage(3), BEATS.tool),
        window.setTimeout(() => setStage(4), BEATS.answer),
        window.setTimeout(run, BEATS.reset),
      ];
    };
    run();
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, []);

  const busy = stage >= 1 && stage <= 3;

  return (
    <div
      className={cn(
        "overflow-hidden rounded-[min(var(--radius-4xl),24px)] border border-border bg-background",
        className,
      )}
    >
      <SidebarProvider shortcut={false} className="h-[42rem] bg-muted/40">
        <Sidebar variant="inset-panel" collapsible="none">
          <SidebarHeader>
            <div className="flex h-8 items-center gap-2 px-1.5">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <LayersIcon className="size-3.5" />
              </span>
              <span className="truncate text-sm font-medium">Planar Assistant</span>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton>
                      <PlusIcon className="size-4" />
                      <span>New chat</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
            {history.map((section) => (
              <SidebarGroup key={section.group}>
                <SidebarGroupLabel>{section.group}</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {section.items.map((item) => (
                      <SidebarMenuItem key={item}>
                        <SidebarMenuButton isActive={item === "Semantic tokens for cards"}>
                          <MessageSquareIcon className="size-4" />
                          <span>{item}</span>
                        </SidebarMenuButton>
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
                <SidebarMenuButton>
                  <BookOpenIcon className="size-4" />
                  <span>Prompt library</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <SettingsIcon className="size-4" />
                  <span>Settings</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset>
          <header className="flex shrink-0 items-center justify-between gap-3 px-4 py-2.5 md:px-2">
            <div className="flex min-w-0 items-center gap-2">
              <SidebarTrigger size="icon-sm" />
              <Separator orientation="vertical" className="h-4" />
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <span className="whitespace-nowrap text-muted-foreground">Chats</span>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>Semantic tokens for cards</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
            </div>
            <div className="flex items-center gap-2">
              <Badge color={busy ? "indigo" : "jade"}>{busy ? "Working" : "Ready"}</Badge>
              <Button variant="outline" size="sm">
                <Share2Icon data-icon="inline-start" />
                Share
              </Button>
            </div>
          </header>

          <SidebarPanel className="gap-0 p-0">
            <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-end gap-6 overflow-hidden px-6 pt-8 pb-3">
              <Message from="user">
                <MessageBody>
                  <MessageContent>
                    <p>How should we structure semantic tokens for cards and borders?</p>
                  </MessageContent>
                </MessageBody>
              </Message>

              {stage >= 1 ? (
                <Message from="assistant" className={appear}>
                  <MessageAvatar>
                    <Avatar>
                      <AvatarFallback>
                        <SparklesIcon className="size-3.5" />
                      </AvatarFallback>
                    </Avatar>
                  </MessageAvatar>
                  <MessageBody className="gap-3">
                    <Reasoning streaming={stage === 1} duration={3}>
                      <ReasoningTrigger />
                      <ReasoningContent>
                        Cards sit one step above the canvas, so they need their
                        own surface token. Borders should stay hairline in both
                        palettes.
                      </ReasoningContent>
                    </Reasoning>

                    {stage >= 2 ? (
                      <div className={appear}>
                        <Task
                          title="Reading the token sheet"
                          status={stage === 2 ? "running" : "done"}
                          defaultOpen
                        >
                          <TaskItem title="Opened globals.css">
                            <TaskFile>src/app/globals.css</TaskFile>
                          </TaskItem>
                          <TaskItem
                            title="Matched surfaces to tokens"
                            status={stage === 2 ? "running" : "done"}
                          />
                        </Task>
                      </div>
                    ) : null}

                    {stage >= 3 ? (
                      <div className={appear}>
                        <Tool
                          name="get_theme_preset"
                          status={stage === 3 ? "running" : "done"}
                          defaultOpen={false}
                        >
                          <ToolTrigger />
                          <ToolContent>
                            <ToolInput value={{ preset: "planar" }} />
                            <ToolOutput value={{ card: "var(--card)", border: "var(--border)" }} />
                          </ToolContent>
                        </Tool>
                      </div>
                    ) : null}

                    {stage >= 4 ? (
                      <div className={cn("flex flex-col gap-3", appear)}>
                        <MessageContent>
                          <p>
                            Keep surface hierarchy to three steps: background for
                            the canvas, card for elevated containers and
                            secondary for subtle fills. Pair every surface with
                            the border token so light and dark stay balanced.
                          </p>
                        </MessageContent>
                        <Sources
                          sources={[
                            { href: "https://planarui.dev/docs/theming", title: "Theming" },
                            { href: "https://planarui.dev/docs/components/card", title: "Card" },
                          ]}
                        />
                        <div className="flex items-center justify-between gap-3">
                          <MessageMeta>Planar Pro 2.5 · 148 tokens</MessageMeta>
                          <MessageActions className="opacity-100">
                            <Button variant="ghost" size="icon-xs" aria-label="Copy">
                              <CopyIcon />
                            </Button>
                            <Button variant="ghost" size="icon-xs" aria-label="Regenerate">
                              <RefreshCwIcon />
                            </Button>
                            <Button variant="ghost" size="icon-xs" aria-label="Good answer">
                              <ThumbsUpIcon />
                            </Button>
                          </MessageActions>
                        </div>
                      </div>
                    ) : null}
                  </MessageBody>
                </Message>
              ) : null}
            </div>

            <div className="mx-auto flex w-full max-w-2xl flex-col gap-3 px-6 pt-3 pb-5">
              <Suggestions>
                {SUGGESTIONS.map((item) => (
                  <Suggestion key={item} suggestion={item} onSelect={noop} />
                ))}
              </Suggestions>
              <PromptInput
                onSubmit={noop}
                onStop={noop}
                status={busy ? "streaming" : "ready"}
              >
                <PromptInputTextarea placeholder="Ask about tokens, layouts, or generate a new block…" />
                <PromptInputToolbar>
                  <Button variant="ghost" size="icon-sm" aria-label="Attach a file">
                    <PaperclipIcon />
                  </Button>
                  <ModelSelector
                    models={MODELS}
                    model={model}
                    onModelChange={setModel}
                    effort={effort}
                    onEffortChange={setEffort}
                  />
                  <PromptInputSubmit />
                </PromptInputToolbar>
              </PromptInput>
            </div>
          </SidebarPanel>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}
