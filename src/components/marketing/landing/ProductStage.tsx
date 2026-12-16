import {
  AlertCircleIcon,
  ArrowUpDownIcon,
  CircleCheckIcon,
  SearchIcon,
  TriangleAlertIcon,
} from "lucide-react";
import type { ReactNode } from "react";

import { Bleed } from "@/components/marketing/landing/Bleed";
import { InView } from "@/components/marketing/landing/InView";
import {
  closedGridClassName,
  delay,
} from "@/components/marketing/landing/motion";
import { Badge, type BadgeColor } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Callout, CalloutIcon, CalloutText } from "@/components/ui/Callout";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Kbd } from "@/components/ui/Kbd";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/Table";
import { popupClassName } from "@/components/ui/styles";
import { cn } from "@/lib/utils";

const invoices: {
  id: string;
  customer: string;
  status: string;
  color: BadgeColor;
  amount: string;
  issued: string;
}[] = [
  { id: "INV-2041", customer: "Northwind", status: "Paid", color: "jade", amount: "€1,240.00", issued: "2 Dec" },
  { id: "INV-2040", customer: "Acme Corp", status: "Due", color: "orange", amount: "€860.00", issued: "1 Dec" },
  { id: "INV-2039", customer: "Globex", status: "Overdue", color: "crimson", amount: "€3,120.00", issued: "24 Nov" },
  { id: "INV-2038", customer: "Initech", status: "Paid", color: "jade", amount: "€420.00", issued: "22 Nov" },
  { id: "INV-2037", customer: "Umbrella", status: "Draft", color: "cyan", amount: "€2,050.00", issued: "20 Nov" },
  { id: "INV-2036", customer: "Hooli", status: "Paid", color: "jade", amount: "€915.00", issued: "18 Nov" },
  { id: "INV-2035", customer: "Stark Industries", status: "Due", color: "orange", amount: "€4,300.00", issued: "15 Nov" },
  { id: "INV-2034", customer: "Wayne Enterprises", status: "Paid", color: "jade", amount: "€1,780.00", issued: "12 Nov" },
  { id: "INV-2033", customer: "Wonka", status: "Draft", color: "cyan", amount: "€640.00", issued: "10 Nov" },
];

const actions = [
  { label: "Send reminder", keys: "⌘R" },
  { label: "Mark as paid", keys: "⌘P" },
  { label: "Duplicate invoice", keys: "⌘D" },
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
  children: ReactNode;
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

/**
 * Three real components, each cut by its frame: a table, the command surface
 * and the status callouts. Static: the live versions are in the docs.
 */
export function ProductStage() {
  return (
    <InView
      threshold={0.15}
      className={cn(closedGridClassName, "md:grid-cols-3 md:grid-rows-2")}
    >
      <Cell
        index={0}
        title="Table"
        body="Sortable headers, selected rows and status badges. Loading, empty and error states ship with it."
        className="md:col-span-2 md:row-span-2"
      >
        <Bleed
          fade="corner"
          className="min-h-[22rem] flex-1"
          innerClassName="top-6 left-6 w-[40rem]"
        >
          <Card className="gap-0 bg-background py-0">
            <div className="flex items-center gap-2 border-b border-border px-4 py-3">
              <span className="text-sm font-medium">Invoices</span>
              <Badge variant="secondary">128</Badge>
              <div className="relative ml-auto w-44">
                <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  readOnly
                  tabIndex={-1}
                  placeholder="Filter invoices"
                  className="h-8 pl-8 text-xs"
                />
              </div>
              <Button size="sm">New invoice</Button>
            </div>
            <div className="p-3">
              <Table className="text-xs">
                <TableHeader>
                  <TableRow>
                    <TableHead>
                      <span className="inline-flex items-center gap-1">
                        Invoice
                        <ArrowUpDownIcon className="size-3" />
                      </span>
                    </TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead className="text-right">Issued</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {invoices.map((invoice, index) => (
                    <TableRow
                      key={invoice.id}
                      data-state={index === 1 ? "selected" : undefined}
                      className="lp-rise"
                      style={delay(0.25 + index * 0.07)}
                    >
                      <TableCell className="font-mono">{invoice.id}</TableCell>
                      <TableCell>{invoice.customer}</TableCell>
                      <TableCell>
                        <Badge color={invoice.color}>{invoice.status}</Badge>
                      </TableCell>
                      <TableCell className="text-right font-mono tabular-nums">
                        {invoice.amount}
                      </TableCell>
                      <TableCell className="text-right text-muted-foreground">
                        {invoice.issued}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        </Bleed>
      </Cell>

      <Cell
        index={1}
        title="Command"
        body="Groups, shortcuts and a footer, on the same popup surface as Menu."
      >
        <Bleed
          fade="corner"
          className="h-52"
          innerClassName="top-6 left-6 w-72"
        >
          {/*
            Same markup and classes as Command, drawn static: cmdk scrolls its
            selected item into view on mount, which jumped the page.
          */}
          <div
            data-slot="command"
            className={cn(
              popupClassName,
              "lp-pop flex w-full flex-col overflow-hidden rounded-2xl bg-popover text-popover-foreground",
            )}
            style={delay(0.4)}
          >
            <div className="flex h-11 items-center gap-2 border-b border-foreground/5 px-3 dark:border-foreground/10">
              <SearchIcon className="size-4 shrink-0 text-muted-foreground" />
              <span className="flex items-center text-xs">
                Send rem
                <span className="ms-px inline-block h-3.5 w-px bg-foreground motion-safe:animate-[planar-blink_1.1s_steps(1)_infinite]" />
              </span>
            </div>
            <div className="p-1">
              <div className="p-1 text-foreground">
                <div className="px-2 py-1.5 text-xs font-medium text-muted-foreground">
                  Actions
                </div>
                {actions.map((action, index) => (
                  <div
                    key={action.label}
                    data-selected={index === 0}
                    className="relative flex min-h-7 items-center gap-2 rounded-xl px-2 py-1.5 text-xs data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground"
                  >
                    {action.label}
                    <Kbd className="ms-auto">{action.keys}</Kbd>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Bleed>
      </Cell>

      <Cell
        index={2}
        title="Callout"
        body="Success, warning and error read the same in light and dark, from the status hues."
      >
        <Bleed
          fade="corner"
          className="h-52"
          innerClassName="top-6 left-6 w-80"
        >
          <div className="flex flex-col gap-2">
            {(
              [
                { color: "jade", icon: <CircleCheckIcon />, text: "Reminder sent to Acme Corp." },
                { color: "orange", icon: <TriangleAlertIcon />, text: "INV-2040 is due tomorrow." },
                { color: "crimson", icon: <AlertCircleIcon />, text: "INV-2039 is 8 days overdue." },
              ] as const
            ).map((item, index) => (
              <div
                key={item.text}
                className="lp-slide"
                style={delay(0.4 + index * 0.18)}
              >
                <Callout color={item.color} size="sm">
                  <CalloutIcon>{item.icon}</CalloutIcon>
                  <CalloutText>{item.text}</CalloutText>
                </Callout>
              </div>
            ))}
          </div>
        </Bleed>
      </Cell>
    </InView>
  );
}
