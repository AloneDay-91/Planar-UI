import { CircleCheckIcon } from "lucide-react";

import { Logo } from "@/components/Logo";
import { AiMark, type AiMarkId, aiMarkName } from "@/components/marketing/AiMarks";
import { Bleed } from "@/components/marketing/landing/Bleed";
import { InView } from "@/components/marketing/landing/InView";
import {
  closedGridClassName,
  delay,
} from "@/components/marketing/landing/motion";
import { Badge } from "@/components/ui/Badge";
import { Callout, CalloutIcon, CalloutText } from "@/components/ui/Callout";
import { CodeBlock } from "@/components/ui/CodeBlock";
import { MCP_TOOLS } from "@/lib/mcp-server";
import { SITE_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

const CONNECT = `claude mcp add --transport http planarui ${SITE_URL}/api/mcp \\
  --header "Authorization: Bearer <YOUR_POLAR_LICENSE_KEY>"`;

const agents: AiMarkId[] = ["claude", "cursor", "codex", "copilot"];

const calls: { tool: string; args: string; result: string }[] = [
  { tool: "list_components", args: 'group: "data"', result: "12 components" },
  { tool: "get_component", args: '"usage-meter"', result: "UsageMeter.tsx" },
  { tool: "get_install_guide", args: '"nextjs"', result: "init + add" },
  { tool: "get_theme_preset", args: '"planar"', result: "planar.css" },
];

function Cell({
  title,
  body,
  children,
  className,
  index,
}: {
  title: string;
  body: string;
  children: React.ReactNode;
  className?: string;
  index: number;
}) {
  return (
    <div
      className={cn("lp-cell lp-rise flex flex-col gap-4 bg-background p-6", className)}
      style={delay(index * 0.12)}
    >
      <div className="flex flex-1 flex-col overflow-hidden rounded-2xl">
        {children}
      </div>
      <div>
        <h3 className="text-sm font-medium">{title}</h3>
        <p className="mt-1 text-sm text-pretty text-muted-foreground">{body}</p>
      </div>
    </div>
  );
}

/** Connect once, then an agent calls the Planar tools and finishes the task. */
export function AgentWindows() {
  return (
    <InView
      threshold={0.15}
      className={cn(closedGridClassName, "md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]")}
    >
      <Cell
        index={0}
        title="Connect once"
        body="One command registers the hosted server. Cursor and Copilot take the same URL as JSON."
      >
        <div className="grid grid-cols-2 gap-2 p-1">
          {agents.map((agent, index) => (
            <div
              key={agent}
              className="lp-pop flex items-center gap-2.5 rounded-2xl border border-border bg-background px-3 py-2.5 text-sm"
              style={delay(0.3 + index * 0.1)}
            >
              <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-muted text-foreground">
                <AiMark id={agent} className="size-4" />
              </span>
              <span className="min-w-0 truncate font-medium">
                {aiMarkName(agent)}
              </span>
              <span
                aria-hidden
                className="ml-auto size-1.5 shrink-0 rounded-full bg-jade-solid"
              />
            </div>
          ))}
        </div>
        <Bleed
          fade="right"
          className="min-h-44 flex-1"
          innerClassName="top-4 left-1 w-[34rem]"
        >
          <div className="lp-slide" style={delay(0.5)}>
            <CodeBlock code={CONNECT} language="bash" title="Terminal" />
          </div>
        </Bleed>
      </Cell>

      <Cell
        index={1}
        title="Then ask"
        body="The agent reads the real source and props, then runs the same CLI you would. No guessed APIs."
      >
        <div className="flex items-center gap-2.5 p-1">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-muted text-foreground">
            <AiMark id="claude" className="size-4" />
          </span>
          <div className="flex min-w-0 flex-col leading-tight">
            <span className="text-sm font-medium">Claude Code</span>
            <span className="text-xs text-muted-foreground">planarui · {MCP_TOOLS.length} tools</span>
          </div>
          <Badge color="jade" className="ml-auto">
            Connected
          </Badge>
        </div>
        <Bleed
          fade="bottom"
          className="min-h-[20rem] flex-1"
          innerClassName="top-3 right-1 left-1"
        >
          <div className="flex flex-col gap-3 text-xs">
            <p
              className="lp-pop w-fit max-w-[85%] self-end rounded-2xl bg-secondary px-3 py-2"
              style={delay(0.3)}
            >
              Add a billing settings page with a plan switcher and a usage
              meter.
            </p>
            <div className="flex flex-col gap-1.5">
              {calls.map((call, index) => (
                <div
                  key={call.tool}
                  className="lp-rise flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-2"
                  style={delay(0.7 + index * 0.25)}
                >
                  <span className="flex items-center gap-1.5 font-mono text-[11px]">
                    <Logo className="size-3 shrink-0" />
                    {call.tool}
                    <span className="text-muted-foreground">({call.args})</span>
                  </span>
                  <Badge variant="secondary" className="ml-auto">
                    {call.result}
                  </Badge>
                </div>
              ))}
            </div>
            <div className="lp-pop" style={delay(1.9)}>
              <Callout color="jade" size="sm">
                <CalloutIcon>
                  <CircleCheckIcon />
                </CalloutIcon>
                <CalloutText>
                  4 files written · BillingSettings.tsx
                </CalloutText>
              </Callout>
            </div>
          </div>
        </Bleed>
      </Cell>
    </InView>
  );
}
