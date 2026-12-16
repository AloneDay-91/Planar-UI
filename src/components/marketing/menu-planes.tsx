import type { CSSProperties } from "react"

import { cn } from "@/lib/utils"

/** Staggered start for an mf-* animation. */
function delay(seconds: number) {
  return { "--mf-delay": `${seconds}s` } as CSSProperties
}

/** One isometric plane, the same drawing as the landing's pillar figures. */
function Plane({
  cx,
  cy,
  w,
  dashed = false,
  fill,
  className,
  style,
}: {
  cx: number
  cy: number
  w: number
  dashed?: boolean
  fill?: string
  className?: string
  style?: CSSProperties
}) {
  const h = w * 0.5
  return (
    <path
      d={`M${cx} ${cy - h}L${cx + w} ${cy}L${cx} ${cy + h}L${cx - w} ${cy}Z`}
      fill={fill ?? "var(--popover)"}
      stroke="currentColor"
      strokeWidth={1}
      strokeDasharray={dashed ? "3 3" : undefined}
      className={className}
      style={style}
    />
  )
}

function Frame({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 300 200"
      aria-hidden
      className={cn("h-auto w-full overflow-visible text-foreground/70", className)}
    >
      {children}
    </svg>
  )
}

/** Components: planes stack up, then a dashed one lands on top and keeps hovering. */
export function StackFigure({ className }: { className?: string }) {
  return (
    <Frame className={className}>
      {[4, 3, 2, 1, 0].map((i) => (
        <Plane
          key={i}
          cx={150}
          cy={150 - i * 11}
          w={72}
          className="mf-rise"
          style={delay(0.05 + (4 - i) * 0.07)}
        />
      ))}
      <g className="mf-drop" style={delay(0.5)}>
        <g className="mf-float" style={delay(1.3)}>
          <Plane cx={150} cy={52} w={72} dashed />
        </g>
      </g>
      <path d="M150 72V104" stroke="currentColor" strokeDasharray="2 3" className="mf-march" />
      <path d="M146 100l4 6 4-6" fill="none" stroke="currentColor" />
    </Frame>
  )
}

/** System: five planes fan out from the middle one, then the filled one lands. */
export function FanFigure({ className }: { className?: string }) {
  return (
    <Frame className={className}>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`translate(${(i - 2) * 26} ${(i - 2) * -13})`}>
          <g
            className="mf-fan"
            style={
              {
                ...delay(0.1),
                "--mf-fx": `${(2 - i) * 26}px`,
                "--mf-fy": `${(2 - i) * -13}px`,
              } as CSSProperties
            }
          >
            <Plane cx={150} cy={112} w={50} />
          </g>
        </g>
      ))}
      <g transform="translate(52 -26)">
        <path
          d="M150 87L200 112L150 137L100 112Z"
          fill="currentColor"
          opacity={0.9}
          className="mf-pop"
          style={delay(0.9)}
        />
      </g>
    </Frame>
  )
}
