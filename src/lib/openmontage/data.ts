/**
 * OpenMontage reference data.
 *
 * Mirrors the real structure of https://github.com/calesthio/OpenMontage
 * (pipeline_defs/, tools/, .env.example). Used by the Studio control panel to
 * compose a production brief that you hand to the OpenMontage agent.
 *
 * OpenMontage is agent-driven: it has no HTTP API. The Studio's job is to help
 * you assemble a precise brief + the env/setup it needs, then copy it into the
 * AI assistant (Claude / Cursor / Copilot) that drives the OpenMontage repo.
 */

export interface Pipeline {
  /** matches the file in pipeline_defs/<id>.yaml */
  id: string;
  name: string;
  blurb: string;
  /** good default duration in seconds */
  defaultDuration: number;
  /** which capability families this pipeline leans on */
  uses: ProviderCategory[];
}

export type ProviderCategory =
  | "video"
  | "image"
  | "tts"
  | "music"
  | "stock"
  | "analysis"
  | "avatar";

export interface Provider {
  id: string;
  name: string;
  category: ProviderCategory;
  /** env var(s) in OpenMontage's .env that enable it */
  envKeys: string[];
  /** true when usable with no API key / no cost */
  free?: boolean;
  note?: string;
}

/** The 12 production pipelines (pipeline_defs/*.yaml, excluding framework-smoke). */
export const PIPELINES: Pipeline[] = [
  {
    id: "animated-explainer",
    name: "Animated Explainer",
    blurb:
      "Concept-to-clip explainer with motion graphics, captions and VO. Great for how-it-works content.",
    defaultDuration: 60,
    uses: ["image", "tts", "music", "video"],
  },
  {
    id: "animation",
    name: "Animation",
    blurb:
      "Stylised animated sequences driven by generated frames and programmatic motion.",
    defaultDuration: 30,
    uses: ["image", "video", "music"],
  },
  {
    id: "avatar-spokesperson",
    name: "Avatar Spokesperson",
    blurb:
      "AI presenter delivers your script to camera. Lip-synced avatar over branded backdrop.",
    defaultDuration: 45,
    uses: ["avatar", "tts", "image"],
  },
  {
    id: "character-animation",
    name: "Character Animation",
    blurb:
      "Animated characters with expression and motion for storytelling and brand mascots.",
    defaultDuration: 30,
    uses: ["image", "video", "tts", "music"],
  },
  {
    id: "cinematic",
    name: "Cinematic Trailer",
    blurb:
      "High-production trailer: generated motion clips, dramatic grade, score and titles.",
    defaultDuration: 30,
    uses: ["video", "music", "image"],
  },
  {
    id: "clip-factory",
    name: "Clip Factory",
    blurb:
      "Batch short-form clips (Reels / Shorts / TikTok) from a single brief.",
    defaultDuration: 20,
    uses: ["video", "stock", "tts", "music"],
  },
  {
    id: "documentary-montage",
    name: "Documentary Montage",
    blurb:
      "Real-footage documentary cut from free archives (Archive.org, Wikimedia, NASA) with narration.",
    defaultDuration: 120,
    uses: ["stock", "tts", "music", "analysis"],
  },
  {
    id: "hybrid",
    name: "Hybrid Production",
    blurb:
      "Mix generated AI footage with real stock clips in one timeline. Maximum flexibility.",
    defaultDuration: 90,
    uses: ["video", "stock", "image", "tts", "music"],
  },
  {
    id: "localization-dub",
    name: "Localization / Dub",
    blurb:
      "Re-voice an existing video into new languages with timed dubbing and subtitles.",
    defaultDuration: 90,
    uses: ["tts", "analysis"],
  },
  {
    id: "podcast-repurpose",
    name: "Podcast Repurpose",
    blurb:
      "Turn a long podcast/audio into captioned highlight clips with speaker diarization.",
    defaultDuration: 45,
    uses: ["analysis", "stock", "music"],
  },
  {
    id: "screen-demo",
    name: "Screen Demo",
    blurb:
      "Product / app walkthrough: screen capture composed with callouts, zooms and VO.",
    defaultDuration: 90,
    uses: ["tts", "music"],
  },
  {
    id: "talking-head",
    name: "Talking Head",
    blurb:
      "Generated or real presenter to camera with captions — interviews, updates, news.",
    defaultDuration: 60,
    uses: ["avatar", "tts", "video", "stock"],
  },
];

/** Providers, grouped by capability, with the env vars that enable each. */
export const PROVIDERS: Provider[] = [
  // Video
  {
    id: "fal-veo",
    name: "Google Veo (via fal)",
    category: "video",
    envKeys: ["FAL_KEY"],
  },
  {
    id: "fal-kling",
    name: "Kling (via fal)",
    category: "video",
    envKeys: ["FAL_KEY"],
  },
  {
    id: "fal-minimax",
    name: "MiniMax (via fal)",
    category: "video",
    envKeys: ["FAL_KEY"],
  },
  {
    id: "runway",
    name: "Runway Gen-4",
    category: "video",
    envKeys: ["RUNWAY_API_KEY"],
  },
  {
    id: "heygen",
    name: "HeyGen (Veo/Sora/Runway/Kling/Seedance)",
    category: "video",
    envKeys: ["HEYGEN_API_KEY"],
  },
  {
    id: "xai-video",
    name: "Grok video",
    category: "video",
    envKeys: ["XAI_API_KEY"],
  },
  {
    id: "local-video",
    name: "Local GPU (LTX-2 / WAN / Hunyuan)",
    category: "video",
    envKeys: ["VIDEO_GEN_LOCAL_ENABLED", "VIDEO_GEN_LOCAL_MODEL"],
    free: true,
    note: "Requires a local GPU + make install-gpu",
  },
  // Image
  {
    id: "fal-flux",
    name: "FLUX (via fal)",
    category: "image",
    envKeys: ["FAL_KEY"],
  },
  {
    id: "google-imagen",
    name: "Google Imagen",
    category: "image",
    envKeys: ["GOOGLE_API_KEY"],
  },
  {
    id: "openai-dalle",
    name: "DALL·E 3",
    category: "image",
    envKeys: ["OPENAI_API_KEY"],
  },
  {
    id: "xai-image",
    name: "Grok image",
    category: "image",
    envKeys: ["XAI_API_KEY"],
  },
  // TTS
  {
    id: "piper",
    name: "Piper (offline)",
    category: "tts",
    envKeys: [],
    free: true,
    note: "Installed by make setup — zero cost",
  },
  {
    id: "google-tts",
    name: "Google Cloud TTS (700+ voices)",
    category: "tts",
    envKeys: ["GOOGLE_API_KEY"],
  },
  {
    id: "elevenlabs",
    name: "ElevenLabs",
    category: "tts",
    envKeys: ["ELEVENLABS_API_KEY"],
  },
  {
    id: "openai-tts",
    name: "OpenAI TTS",
    category: "tts",
    envKeys: ["OPENAI_API_KEY"],
  },
  {
    id: "doubao-tts",
    name: "Doubao Speech",
    category: "tts",
    envKeys: ["DOUBAO_SPEECH_API_KEY"],
  },
  // Music
  { id: "suno", name: "Suno", category: "music", envKeys: ["SUNO_API_KEY"] },
  // Stock media (free)
  {
    id: "archive",
    name: "Archive.org",
    category: "stock",
    envKeys: [],
    free: true,
    note: "Free public-domain footage — no key",
  },
  {
    id: "wikimedia",
    name: "Wikimedia Commons",
    category: "stock",
    envKeys: [],
    free: true,
    note: "Free — no key",
  },
  {
    id: "pexels",
    name: "Pexels",
    category: "stock",
    envKeys: ["PEXELS_API_KEY"],
    free: true,
    note: "Free key",
  },
  {
    id: "pixabay",
    name: "Pixabay",
    category: "stock",
    envKeys: ["PIXABAY_API_KEY"],
    free: true,
    note: "Free key",
  },
  {
    id: "unsplash",
    name: "Unsplash",
    category: "stock",
    envKeys: ["UNSPLASH_ACCESS_KEY"],
    free: true,
    note: "Free key (images)",
  },
  // Analysis
  {
    id: "hf",
    name: "HuggingFace (diarization)",
    category: "analysis",
    envKeys: ["HF_TOKEN"],
    free: true,
    note: "Free token",
  },
  // Avatar (local installs)
  {
    id: "wav2lip",
    name: "Wav2Lip (local)",
    category: "avatar",
    envKeys: ["WAV2LIP_PATH"],
    free: true,
    note: "Local repo path",
  },
  {
    id: "sadtalker",
    name: "SadTalker (local)",
    category: "avatar",
    envKeys: ["SADTALKER_PATH"],
    free: true,
    note: "Local repo path",
  },
];

export const CATEGORY_LABEL: Record<ProviderCategory, string> = {
  video: "Video generation",
  image: "Image generation",
  tts: "Voice / TTS",
  music: "Music",
  stock: "Stock footage",
  analysis: "Analysis",
  avatar: "Avatar / lip-sync",
};

export interface StylePreset {
  id: string;
  name: string;
  desc: string;
}

export const STYLES: StylePreset[] = [
  {
    id: "clean-corporate",
    name: "Clean Corporate",
    desc: "Minimal, bright, brand-safe motion graphics.",
  },
  {
    id: "cinematic-grade",
    name: "Cinematic",
    desc: "Filmic grade, shallow depth, dramatic lighting.",
  },
  {
    id: "bold-kinetic",
    name: "Bold Kinetic",
    desc: "Punchy type, fast cuts — built for short-form.",
  },
  {
    id: "documentary",
    name: "Documentary",
    desc: "Archival, grounded, restrained pacing.",
  },
  {
    id: "playful-animated",
    name: "Playful Animated",
    desc: "Friendly characters, springy motion.",
  },
  {
    id: "tech-blueprint",
    name: "Tech Blueprint",
    desc: "Schematic, grid overlays, mono labels.",
  },
];

export const ASPECT_RATIOS = [
  { id: "16:9", name: "16:9 — Landscape (YouTube)" },
  { id: "9:16", name: "9:16 — Vertical (Shorts / Reels / TikTok)" },
  { id: "1:1", name: "1:1 — Square (feed)" },
  { id: "4:5", name: "4:5 — Portrait (feed)" },
  { id: "21:9", name: "21:9 — Cinematic ultrawide" },
];

export interface BudgetTier {
  id: "zero" | "standard" | "premium";
  name: string;
  desc: string;
}

export const BUDGET_TIERS: BudgetTier[] = [
  {
    id: "zero",
    name: "Zero-cost",
    desc: "Piper TTS, free archives (Archive.org / Wikimedia), Remotion + FFmpeg only. No API keys required.",
  },
  {
    id: "standard",
    name: "Standard",
    desc: "Balanced quality/cost. Paid stock + mid-tier generation where it counts.",
  },
  {
    id: "premium",
    name: "Premium",
    desc: "Best-available models (Veo / Kling / ElevenLabs / Suno). Prioritise quality over cost.",
  },
];

export const VOICE_STYLES = [
  "Warm narrator",
  "Energetic / upbeat",
  "Calm documentary",
  "Authoritative news",
  "Conversational",
  "No voiceover (text + music only)",
];
