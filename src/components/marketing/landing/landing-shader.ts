import { BUILTIN_SHADERS } from "@/lib/shaders";

/** The shader behind the landing demos: a pale silk blend that works with the page. */
export const LANDING_SHADER = (
  BUILTIN_SHADERS.find((shader) => shader.id === "dreamy-fabrica") ??
  BUILTIN_SHADERS[0]
).config;
