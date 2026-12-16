export { default as VoiceInput } from "./VoiceInput.vue"
export { default as VoiceOrbCanvas } from "./VoiceOrbCanvas.vue"
export { VOICE_ORB_COLORS, type VoiceOrbLevels } from "./voice-orb"

export type VoiceInputState = "idle" | "recording" | "paused" | "recorded"

export type VoiceInputResult = {
  duration: number
  blob: Blob | null
  simulated: boolean
}

export type VoiceInputProps = {
  /** Force simulated waveform preview without requesting microphone permissions. */
  demo?: boolean
  /** "orb" draws a WebGL shader that reacts to the voice; "bars" draws the waveform. */
  visual?: "orb" | "bars"
  /** Five orb colors (hex): left, top, right, bottom-right, bottom. */
  colors?: readonly string[]
  /** Number of waveform bars rendered when `visual` is "bars". */
  bars?: number
  /** Optional maximum recording length in seconds. */
  maxDuration?: number
  disabled?: boolean
  class?: import("vue").HTMLAttributes["class"]
}
