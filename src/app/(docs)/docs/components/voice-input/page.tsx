import { VoiceInputBarsDemo, VoiceInputColorsDemo, VoiceInputDemo } from "@/components/docs/FormsExtraExamples"
import { CodeBlock } from "@/components/docs/CodeBlock"
import { Preview } from "@/components/docs/Preview"
import { ComponentDocs } from "@/components/docs/ComponentDocs"

export default function VoiceInputPage() {
  return (
    <ComponentDocs
      name="Voice Input"
      description="Microphone recorder with a liquid shader orb that moves with your voice, a simulated preview fallback, elapsed timer, and record/pause/stop/reset controls."
      preview={<VoiceInputDemo />}
      usage={`import { VoiceInput } from "@/components/ui/VoiceInput"

<VoiceInput
  maxDuration={60}
  onRecordingComplete={({ duration, blob }) => console.log(duration, blob)}
/>`}
      extraHeadings={[
        { id: "orb", text: "Reactive orb", level: 2 },
        { id: "colors", text: "Colors", level: 2 },
        { id: "bars", text: "Waveform bars", level: 2 },
        { id: "audio-pipeline", text: "Live mic and preview fallback", level: 2 },
        { id: "states", text: "Recorder states", level: 2 },
      ]}
      extra={
        <>
          <section className="space-y-4">
            <h2 id="orb">Reactive orb</h2>
            <p>
              The orb is a small WebGL shader: colored blobs behind a glass lens, over a liquid surface. Your voice stirs that surface, so its folds bend the colors and catch the light; louder speech makes bigger, faster folds, low frequencies push the colors outward and highs brighten them. It settles when you stop talking, freezes on pause and falls back to CSS gradients without WebGL. In the preview above, press the mic and allow microphone access to try it live. The button in the middle starts, pauses and resumes.
            </p>
          </section>
          <section className="space-y-4">
            <h2 id="colors">Colors</h2>
            <p>
              <code>colors</code> takes five hex colors, placed left, top, right, bottom-right and bottom.
            </p>
            <Preview>
              <VoiceInputColorsDemo />
            </Preview>
            <CodeBlock code={`<VoiceInput colors={["#9db8f8", "#c59af2", "#f2a6d6", "#f7b5a3", "#dff1ff"]} />`} />
          </section>
          <section className="space-y-4">
            <h2 id="bars">Waveform bars</h2>
            <p>
              <code>visual=&quot;bars&quot;</code> keeps the compact waveform instead of the orb.
            </p>
            <Preview>
              <VoiceInputBarsDemo />
            </Preview>
            <CodeBlock code={`<VoiceInput visual="bars" />`} />
          </section>
          <section className="space-y-4">
            <h2 id="audio-pipeline">Live mic and preview fallback</h2>
            <p>
              When microphone access is granted, <code>VoiceInput</code> reads loudness and frequency bands from an <code>AnalyserNode</code> and captures audio with <code>MediaRecorder</code>. Pass <code>demo</code> or deny permission to fall back cleanly to simulated, speech-like levels.
            </p>
          </section>
          <section className="space-y-4">
            <h2 id="states">Recorder states</h2>
            <p>
              The component transitions through <code>idle</code>, <code>recording</code>, <code>paused</code>, and <code>recorded</code>, reporting changes via <code>onStateChange</code> and delivering the finished clip to <code>onRecordingComplete</code>.
            </p>
          </section>
        </>
      }
    />
  )
}
