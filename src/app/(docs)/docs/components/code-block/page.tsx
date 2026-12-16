import { CodeBlock } from "@/components/docs/CodeBlock"
import { ComponentDocs } from "@/components/docs/ComponentDocs"
import { Preview } from "@/components/docs/Preview"
import { CodeBlockDemo, CodeBlockLanguagesDemo } from "@/components/docs/AiExamples"

export default function CodeBlockPage() {
  return (
    <ComponentDocs
      name="Code Block"
      description="Highlighted code in a framed panel, with the file name, the language and a copy button. Colors come from the theme's status inks, in light and dark."
      preview={<CodeBlockDemo />}
      usage={`import { CodeBlock } from "@/components/ui/CodeBlock"

<CodeBlock title="theme-toggle.tsx" lineNumbers highlightLines={[6, 7]} code={source} />`}
      extraHeadings={[
        { id: "languages", text: "Languages", level: 2 },
        { id: "highlight", text: "Custom highlighter", level: 2 },
        { id: "options", text: "Options", level: 2 },
      ]}
      extra={
        <>
          <section className="space-y-4">
            <h2 id="languages">Languages</h2>
            <p>
              Highlighting is built in with sugar-high. The language comes from <code>language</code> (a name, alias or extension such as <code>tsx</code>, <code>json</code> or <code>bash</code>) or, when it is missing, from the extension of <code>title</code>. Shell snippets get a terminal icon. <code>language=&quot;plaintext&quot;</code> turns highlighting off.
            </p>
            <Preview>
              <CodeBlockLanguagesDemo />
            </Preview>
          </section>
          <section className="space-y-4">
            <h2 id="highlight">Custom highlighter</h2>
            <p>
              Pass nodes as children to use another highlighter, such as Shiki. <code>code</code> stays the plain text the copy button copies.
            </p>
            <CodeBlock
              code={`<CodeBlock code={source} language="tsx">
  <code dangerouslySetInnerHTML={{ __html: html }} />
</CodeBlock>`}
            />
          </section>
          <section className="space-y-4">
            <h2 id="options">Options</h2>
            <p>
              <code>lineNumbers</code> adds a gutter, <code>highlightLines</code> marks lines by number, <code>wrap</code> breaks long lines instead of scrolling sideways, <code>maxHeight</code> caps the body, <code>collapseAfter</code> folds long files behind a Show more button, <code>actions</code> adds header buttons, <code>copyable</code> hides the button. The body is focusable so keyboard users can scroll it.
            </p>
          </section>
        </>
      }
    />
  )
}
