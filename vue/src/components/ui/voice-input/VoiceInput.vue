<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from "vue"
import { Mic, Pause, Play, RotateCcw, Square } from "@lucide/vue"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { VoiceInputProps, VoiceInputResult, VoiceInputState } from "."
import VoiceOrbCanvas from "./VoiceOrbCanvas.vue"
import { readVoiceLevels, simulateVoiceLevels, VOICE_ORB_COLORS, type VoiceOrbLevels } from "./voice-orb"

/**
 * Microphone voice recorder with a shader orb (or waveform bars) (Web Audio API
 * AnalyserNode with a simulated preview fallback), elapsed timer, and
 * record/pause/stop/reset controls.
 */
const props = withDefaults(defineProps<VoiceInputProps>(), {
  demo: false,
  visual: "orb",
  colors: () => VOICE_ORB_COLORS,
  bars: 28,
  disabled: false,
})

const emit = defineEmits<{
  stateChange: [state: VoiceInputState]
  recordingComplete: [result: VoiceInputResult]
}>()

function formatDuration(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60)
  const secs = totalSeconds % 60
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`
}

function idleLevels(count: number): number[] {
  return Array.from({ length: count }, (_, i) => {
    const t = i / Math.max(1, count - 1)
    const arch = Math.sin(t * Math.PI)
    return 0.14 + arch * 0.12
  })
}

const state = ref<VoiceInputState>("idle")
const elapsed = ref(0)
const simulated = ref(props.demo)
const levels = ref<number[]>(idleLevels(props.bars))

let rafId: number | null = null
let timerId: number | null = null
let stream: MediaStream | null = null
let audioCtx: AudioContext | null = null
let analyser: AnalyserNode | null = null
let recorder: MediaRecorder | null = null
let chunks: BlobPart[] = []
let phase = 0
const silent: VoiceOrbLevels = { level: 0, low: 0, mid: 0, high: 0 }
let orbLevels: VoiceOrbLevels = silent
const getOrbLevels = () => orbLevels

function setRecorderState(next: VoiceInputState) {
  state.value = next
  emit("stateChange", next)
}

function stopAudioPipeline() {
  if (rafId !== null) {
    window.cancelAnimationFrame(rafId)
    rafId = null
  }
  if (timerId !== null) {
    window.clearInterval(timerId)
    timerId = null
  }
  if (stream) {
    stream.getTracks().forEach((track) => track.stop())
    stream = null
  }
  if (audioCtx) {
    void audioCtx.close()
    audioCtx = null
  }
  analyser = null
  orbLevels = silent
}

function startWaveformLoop() {
  if (rafId !== null) window.cancelAnimationFrame(rafId)
  const bars = props.bars
  const timeData = new Uint8Array(analyser?.fftSize ?? 0)
  const freqData = new Uint8Array(analyser?.frequencyBinCount ?? 0)
  const startedAt = performance.now() - phase * 1000

  const tick = () => {
    if (state.value !== "recording") return

    if (props.visual === "orb") {
      const seconds = (performance.now() - startedAt) / 1000
      phase = seconds
      orbLevels =
        analyser && !simulated.value ? readVoiceLevels(analyser, timeData, freqData) : simulateVoiceLevels(seconds)
    } else if (analyser && !simulated.value) {
      const data = new Uint8Array(analyser.frequencyBinCount)
      analyser.getByteFrequencyData(data)
      const step = Math.max(1, Math.floor(data.length / bars))
      const nextLevels: number[] = []
      for (let i = 0; i < bars; i += 1) {
        const val = data[Math.min(data.length - 1, i * step)] ?? 0
        nextLevels.push(Math.max(0.14, Math.min(1, val / 210)))
      }
      levels.value = nextLevels
    } else {
      phase += 0.14
      const p = phase
      levels.value = Array.from({ length: bars }, (_, i) => {
        const centerWeight = Math.sin((i / Math.max(1, bars - 1)) * Math.PI)
        const wave = 0.45 + 0.3 * Math.sin(p + i * 0.55) + 0.2 * Math.cos(p * 1.7 - i * 0.35)
        return Math.max(0.14, Math.min(1, 0.16 + wave * centerWeight * 0.84))
      })
    }

    rafId = window.requestAnimationFrame(tick)
  }

  rafId = window.requestAnimationFrame(tick)
}

function finishRecording() {
  const duration = elapsed.value
  const isSim = simulated.value
  const rec = recorder

  if (rec && rec.state !== "inactive") {
    rec.onstop = () => {
      const blob = chunks.length > 0 ? new Blob(chunks, { type: rec.mimeType || "audio/webm" }) : null
      chunks = []
      emit("recordingComplete", { duration, blob, simulated: false })
    }
    rec.stop()
    recorder = null
  } else {
    emit("recordingComplete", { duration, blob: null, simulated: isSim })
  }

  stopAudioPipeline()
  setRecorderState("recorded")
}

function startTimer() {
  if (timerId !== null) window.clearInterval(timerId)
  timerId = window.setInterval(() => {
    elapsed.value += 1
    if (props.maxDuration && elapsed.value >= props.maxDuration) {
      finishRecording()
    }
  }, 1000)
}

async function handleStart() {
  if (props.disabled) return

  stopAudioPipeline()
  elapsed.value = 0
  chunks = []

  let useSimulated = props.demo
  if (!useSimulated && typeof navigator !== "undefined" && navigator.mediaDevices?.getUserMedia) {
    try {
      const media = await navigator.mediaDevices.getUserMedia({ audio: true })
      stream = media

      const AudioContextCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (AudioContextCtor) {
        const ctx = new AudioContextCtor()
        const source = ctx.createMediaStreamSource(media)
        const node = ctx.createAnalyser()
        node.fftSize = props.visual === "orb" ? 512 : 128
        source.connect(node)
        audioCtx = ctx
        analyser = node
      }

      if (typeof MediaRecorder !== "undefined") {
        const rec = new MediaRecorder(media)
        rec.ondataavailable = (event) => {
          if (event.data.size > 0) chunks.push(event.data)
        }
        rec.start()
        recorder = rec
      }
    } catch {
      useSimulated = true
    }
  } else {
    useSimulated = true
  }

  simulated.value = useSimulated
  setRecorderState("recording")
  startTimer()
  startWaveformLoop()
}

function handlePause() {
  if (state.value !== "recording") return
  if (rafId !== null) {
    window.cancelAnimationFrame(rafId)
    rafId = null
  }
  if (timerId !== null) {
    window.clearInterval(timerId)
    timerId = null
  }
  if (recorder && recorder.state === "recording") recorder.pause()
  orbLevels = silent
  setRecorderState("paused")
}

function handleResume() {
  if (state.value !== "paused") return
  if (recorder && recorder.state === "paused") recorder.resume()
  setRecorderState("recording")
  startTimer()
  startWaveformLoop()
}

function handleReset() {
  stopAudioPipeline()
  recorder = null
  chunks = []
  elapsed.value = 0
  levels.value = idleLevels(props.bars)
  setRecorderState("idle")
}

onBeforeUnmount(() => {
  stopAudioPipeline()
  if (recorder && recorder.state !== "inactive") recorder.stop()
})

const statusMeta = computed(
  () =>
    ({
      idle: { label: "Ready", dot: "bg-muted-foreground/40" },
      recording: { label: "Recording", dot: "bg-crimson-solid animate-pulse" },
      paused: { label: "Paused", dot: "bg-orange-solid" },
      recorded: { label: "Recorded", dot: "bg-jade-solid" },
    })[state.value],
)

const barClass = computed(() =>
  state.value === "recording"
    ? "bg-primary"
    : state.value === "paused"
      ? "bg-orange-solid/70"
      : state.value === "recorded"
        ? "bg-jade-solid/75"
        : "bg-muted-foreground/30",
)
</script>

<template>
  <div
    data-slot="voice-input"
    :data-state="state"
    :class="cn('flex w-full max-w-md flex-col gap-3 rounded-2xl border border-border bg-card p-3.5', props.class)"
  >
    <div class="flex items-center justify-between gap-2">
      <div class="flex items-center gap-2">
        <span aria-hidden="true" :class="cn('size-2 rounded-full', statusMeta.dot)" />
        <span class="text-xs font-medium text-foreground">{{ statusMeta.label }}</span>
        <Badge v-if="state !== 'idle'" :color="simulated ? 'indigo' : 'jade'">
          {{ simulated ? "Preview" : "Live mic" }}
        </Badge>
      </div>
      <span class="text-xs text-muted-foreground tabular-nums">
        {{ formatDuration(elapsed) }}{{ maxDuration ? ` / ${formatDuration(maxDuration)}` : "" }}
      </span>
    </div>

    <div v-if="visual === 'orb'" class="relative grid place-items-center py-2">
      <VoiceOrbCanvas
        :get-levels="getOrbLevels"
        :colors="colors"
        :mode="state === 'recording' ? 'active' : state === 'paused' ? 'paused' : 'idle'"
        class="col-start-1 row-start-1"
      />
      <Button
        type="button"
        variant="secondary"
        size="icon-lg"
        :disabled="disabled"
        :aria-label="state === 'recording' ? 'Pause' : state === 'paused' ? 'Resume' : 'Start recording'"
        class="col-start-1 row-start-1"
        @click="state === 'recording' ? handlePause() : state === 'paused' ? handleResume() : handleStart()"
      >
        <Pause v-if="state === 'recording'" />
        <Play v-else-if="state === 'paused'" />
        <Mic v-else />
      </Button>
      <span class="sr-only" role="status">{{ statusMeta.label }}</span>
    </div>
    <div
      v-else
      data-slot="voice-input-waveform"
      role="img"
      :aria-label="`Audio waveform (${statusMeta.label})`"
      class="flex h-12 items-center justify-between gap-1 rounded-xl bg-muted/40 px-3"
    >
      <span
        v-for="(level, index) in levels"
        :key="index"
        :class="cn('w-1 flex-1 rounded-full transition-[height,background-color] duration-100', barClass)"
        :style="{ height: `${Math.round(level * 100)}%` }"
      />
    </div>

    <div v-if="visual === 'orb'" data-slot="voice-input-controls" class="flex h-7 items-center justify-center gap-2">
      <span v-if="state === 'idle'" class="text-xs text-muted-foreground">Press the mic to start recording</span>
      <template v-else-if="state === 'recorded'">
        <span class="text-xs text-muted-foreground tabular-nums">Captured {{ formatDuration(elapsed) }}</span>
        <Button type="button" variant="outline" size="sm" @click="handleReset">
          <RotateCcw data-icon="inline-start" />
          Reset
        </Button>
      </template>
      <Button v-else type="button" variant="destructive" size="sm" @click="finishRecording">
        <Square data-icon="inline-start" />
        Stop
      </Button>
    </div>
    <div v-else data-slot="voice-input-controls" class="flex items-center justify-between gap-2">
      <Button v-if="state === 'idle'" type="button" size="sm" :disabled="disabled" @click="handleStart">
        <Mic data-icon="inline-start" />
        Start recording
      </Button>
      <div v-else-if="state === 'recording'" class="flex items-center gap-1.5">
        <Button type="button" variant="outline" size="sm" @click="handlePause">
          <Pause data-icon="inline-start" />
          Pause
        </Button>
        <Button type="button" variant="destructive" size="sm" @click="finishRecording">
          <Square data-icon="inline-start" />
          Stop
        </Button>
      </div>
      <div v-else-if="state === 'paused'" class="flex items-center gap-1.5">
        <Button type="button" size="sm" @click="handleResume">
          <Play data-icon="inline-start" />
          Resume
        </Button>
        <Button type="button" variant="destructive" size="sm" @click="finishRecording">
          <Square data-icon="inline-start" />
          Stop
        </Button>
      </div>
      <div v-else class="flex items-center gap-1.5">
        <Button type="button" size="sm" :disabled="disabled" @click="handleStart">
          <Mic data-icon="inline-start" />
          Record again
        </Button>
        <Button type="button" variant="outline" size="sm" @click="handleReset">
          <RotateCcw data-icon="inline-start" />
          Reset
        </Button>
      </div>

      <span v-if="state === 'recorded'" class="text-[11px] text-muted-foreground tabular-nums">
        Captured {{ formatDuration(elapsed) }}
      </span>
    </div>
  </div>
</template>
