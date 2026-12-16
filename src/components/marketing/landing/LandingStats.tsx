import { InView } from "@/components/marketing/landing/InView";
import {
  closedGridClassName,
  delay,
} from "@/components/marketing/landing/motion";
import { componentItems } from "@/lib/docs-nav";
import { MCP_TOOLS } from "@/lib/mcp-server";
import { FRAMEWORKS } from "@/lib/site";
import { cn } from "@/lib/utils";

const stats = [
  { value: String(componentItems.length), label: "components, React and Vue" },
  { value: String(MCP_TOOLS.length), label: "MCP tools for agents" },
  { value: String(FRAMEWORKS.length), label: "React stacks with a guide" },
  { value: "MIT", label: "license on every component" },
];

/** Four numbers, each read from the source that owns it. */
export function LandingStats() {
  return (
    <InView threshold={0.5}>
      <dl className={cn(closedGridClassName, "grid-cols-2 md:grid-cols-4")}>
        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className="lp-cell lp-rise flex flex-col-reverse gap-1 bg-background p-6 md:p-8"
            style={delay(index * 0.1)}
          >
            <dt className="text-xs text-muted-foreground">{stat.label}</dt>
            <dd className="font-heading text-3xl leading-none font-normal tracking-[-0.025em]">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
    </InView>
  );
}
