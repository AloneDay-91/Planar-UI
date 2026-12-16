"use client"

import { CodeBlock } from "@/components/docs/CodeBlock"
import { ComponentDocs } from "@/components/docs/ComponentDocs"
import { Preview } from "@/components/docs/Preview"
import { Label } from "@/components/ui/Label"
import { Slider } from "@/components/ui/Slider"

export default function SliderPage() {
  return (
    <ComponentDocs
      name="Slider"
      description="Styleable range control. Built on @base-ui/react/slider."
      preview={<Slider className="w-56" defaultValue={40} />}
      usage={`import { Slider } from "@/components/ui/Slider"

<Slider defaultValue={40} />`}
      extraHeadings={[
        { id: "tooltip", text: "Tooltip", level: 2 },
        { id: "block", text: "Block", level: 2 },
      ]}
      extra={
        <>
        <section className="space-y-4">
          <h2 id="tooltip">Tooltip</h2>
          <p>
            <code>tooltip</code> shows the value in a bubble above the thumb,
            on hover, focus, and while dragging. Set it to{" "}
            <code>&quot;always&quot;</code> to keep it visible, and format the
            text with <code>formatTooltip</code>. A range gets one bubble per
            thumb.
          </p>
          <Preview>
            <div className="flex w-56 flex-col gap-14 pt-8">
            <Slider defaultValue={40} tooltip aria-label="Volume" />
            <Slider
              defaultValue={[20, 80]}
              tooltip="always"
              formatTooltip={(value) => `€${value}`}
              aria-label="Price"
            />
            </div>
          </Preview>
          <CodeBlock
            code={`<Slider defaultValue={40} tooltip />
<Slider
  defaultValue={[20, 80]}
  tooltip="always"
  formatTooltip={(value) => \`€\${value}\`}
/>`}
          />
        </section>
        <section className="space-y-4">
          <h2 id="block">Block</h2>
          <p>
            <code>variant=&quot;block&quot;</code> draws a tall well where the
            selection is a paper block with grips. The values sit under the
            grips and the limits under the ends. Turn them off with{" "}
            <code>tooltip={"{false}"}</code> and{" "}
            <code>showLimits={"{false}"}</code>.
          </p>
          <Preview>
            <div className="flex w-72 flex-col gap-10">
              <div className="flex flex-col gap-2.5">
                <Label id="slider-price">Price range</Label>
                <Slider variant="block" defaultValue={[25, 75]} aria-labelledby="slider-price" />
              </div>
              <div className="flex flex-col gap-2.5">
                <Label id="slider-opacity">Opacity</Label>
                <Slider
                  variant="block"
                  defaultValue={60}
                  formatTooltip={(value) => `${value}%`}
                  aria-labelledby="slider-opacity"
                />
              </div>
            </div>
          </Preview>
          <CodeBlock
            code={`<Slider variant="block" defaultValue={[25, 75]} />
<Slider variant="block" defaultValue={60} formatTooltip={(value) => \`\${value}%\`} />`}
          />
        </section>
        </>
      }
    />
  )
}
