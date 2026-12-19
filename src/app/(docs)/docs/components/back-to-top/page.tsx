import { CodeBlock } from "@/components/docs/CodeBlock"
import { ComponentDocs } from "@/components/docs/ComponentDocs"
import { BackToTop } from "@/components/ui/BackToTop"

export default function BackToTopPage() {
  return (
    <ComponentDocs
      name="Back To Top"
      description="A floating button that fades in once the page has scrolled, and takes the reader back to the top. Scroll this page to see the one in the corner."
      preview={
        <div className="flex flex-wrap items-center gap-3">
          <BackToTop threshold={0} className="static" />
          <BackToTop threshold={0} className="static" variant="secondary">
            Back to top
          </BackToTop>
        </div>
      }
      usage={`import { BackToTop } from "@/components/ui/BackToTop"

// Once, in the root layout: it is fixed to the bottom corner.
<body>
  {children}
  <BackToTop />
</body>`}
      extraHeadings={[
        { id: "threshold", text: "Threshold", level: 2 },
        { id: "placement", text: "Placement", level: 2 },
        { id: "accessibility", text: "Accessibility", level: 2 },
      ]}
      extra={
        <>
          <section className="space-y-4">
            <h2 id="threshold">Threshold</h2>
            <p>
              The button shows once the window has scrolled past{" "}
              <code>threshold</code> pixels, 400 by default, and fades out
              again near the top. <code>0</code> keeps it shown.
            </p>
            <CodeBlock code={`<BackToTop threshold={800} />`} />
          </section>
          <section className="space-y-4">
            <h2 id="placement">Placement</h2>
            <p>
              It is <code>fixed</code> to the bottom end corner. Move it with
              utilities, for example above a chat launcher, or pass children
              for a labelled pill.
            </p>
            <CodeBlock
              code={`<BackToTop className="bottom-20" />

<BackToTop variant="secondary">Back to top</BackToTop>`}
            />
          </section>
          <section className="space-y-4">
            <h2 id="accessibility">Accessibility</h2>
            <p>
              The icon button is named <code>label</code> ("Back to top").
              While hidden it is <code>inert</code>, so it leaves the tab order
              and the accessibility tree. With reduced motion the fade is
              dropped and the scroll is instant.
            </p>
          </section>
        </>
      }
    />
  )
}
