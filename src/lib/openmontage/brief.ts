import {
  PIPELINES,
  PROVIDERS,
  STYLES,
  BUDGET_TIERS,
  type ProviderCategory,
} from "./data";

export interface BriefConfig {
  pipelineId: string;
  topic: string;
  durationSec: number;
  aspectRatio: string;
  styleId: string;
  voiceStyle: string;
  language: string;
  music: boolean;
  captions: boolean;
  budgetId: string;
  /** provider ids the user has enabled (has keys for) */
  enabledProviders: string[];
  /** optional reference video URL to analyse & differentiate from */
  referenceUrl: string;
  notes: string;
}

export const DEFAULT_CONFIG: BriefConfig = {
  pipelineId: PIPELINES[0].id,
  topic: "",
  durationSec: PIPELINES[0].defaultDuration,
  aspectRatio: "16:9",
  styleId: STYLES[0].id,
  voiceStyle: "Warm narrator",
  language: "English (US)",
  music: true,
  captions: true,
  budgetId: "zero",
  enabledProviders: PROVIDERS.filter((p) => p.free).map((p) => p.id),
  referenceUrl: "",
  notes: "",
};

function fmtDuration(sec: number): string {
  if (sec < 60) return `${sec} seconds`;
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return s ? `${m}m ${s}s` : `${m} minute${m > 1 ? "s" : ""}`;
}

/** The env vars required for the providers the user enabled. */
export function requiredEnvKeys(cfg: BriefConfig): string[] {
  const keys = new Set<string>();
  for (const id of cfg.enabledProviders) {
    const p = PROVIDERS.find((x) => x.id === id);
    p?.envKeys.forEach((k) => keys.add(k));
  }
  return [...keys].sort();
}

/** The natural-language brief you hand to the OpenMontage agent. */
export function buildBrief(cfg: BriefConfig): string {
  const pipeline = PIPELINES.find((p) => p.id === cfg.pipelineId);
  const style = STYLES.find((s) => s.id === cfg.styleId);
  const budget = BUDGET_TIERS.find((b) => b.id === cfg.budgetId);

  const enabled = cfg.enabledProviders
    .map((id) => PROVIDERS.find((p) => p.id === id))
    .filter(Boolean);
  const byCat = (cat: ProviderCategory) =>
    enabled.filter((p) => p!.category === cat).map((p) => p!.name);

  const lines: string[] = [];
  lines.push(
    `Produce a video using the OpenMontage "${pipeline?.name}" pipeline (pipeline_defs/${cfg.pipelineId}.yaml).`,
  );
  lines.push("");
  lines.push("BRIEF");
  lines.push(`- Topic: ${cfg.topic.trim() || "<describe your topic here>"}`);
  lines.push(`- Target length: ${fmtDuration(cfg.durationSec)}`);
  lines.push(`- Aspect ratio: ${cfg.aspectRatio}`);
  lines.push(`- Visual style: ${style?.name} — ${style?.desc}`);
  lines.push(`- Language: ${cfg.language}`);
  lines.push(
    `- Voiceover: ${cfg.voiceStyle === "No voiceover (text + music only)" ? "none (on-screen text only)" : cfg.voiceStyle}`,
  );
  lines.push(`- Music: ${cfg.music ? "yes — score the piece" : "no music"}`);
  lines.push(
    `- Captions / subtitles: ${cfg.captions ? "yes, burn in styled captions" : "no captions"}`,
  );
  lines.push(`- Budget posture: ${budget?.name} — ${budget?.desc}`);
  if (cfg.referenceUrl.trim()) {
    lines.push(
      `- Reference video: ${cfg.referenceUrl.trim()} — analyse it, then produce something clearly differentiated (don't copy).`,
    );
  }
  if (cfg.notes.trim()) {
    lines.push(`- Extra direction: ${cfg.notes.trim()}`);
  }

  lines.push("");
  lines.push(
    "PROVIDERS I HAVE CONFIGURED (use scored selection to pick within these)",
  );
  const cats: ProviderCategory[] = [
    "video",
    "image",
    "tts",
    "music",
    "stock",
    "analysis",
    "avatar",
  ];
  for (const cat of cats) {
    const names = byCat(cat);
    if (names.length) lines.push(`- ${cat}: ${names.join(", ")}`);
  }
  if (!enabled.length) {
    lines.push(
      "- (none selected — run fully zero-cost with Piper TTS + free archives + Remotion/FFmpeg)",
    );
  }

  lines.push("");
  lines.push("WORKFLOW");
  lines.push(
    "1. Read the pipeline manifest + stage-director skills before starting.",
  );
  lines.push(
    "2. Research the topic (web/news/academic) before writing the script.",
  );
  lines.push(
    "3. Write the script with voice direction, then generate/retrieve assets.",
  );
  lines.push("4. Compose with Remotion/HyperFrames; apply captions and grade.");
  lines.push(
    "5. Run pre-compose validation and post-render self-review (quality gates) before delivering.",
  );
  lines.push(
    "6. Log provider choices and alternatives in the decision audit trail.",
  );

  return lines.join("\n");
}

/** A ready-to-paste .env snippet for the required keys. */
export function buildEnvSnippet(cfg: BriefConfig): string {
  const keys = requiredEnvKeys(cfg);
  if (!keys.length) {
    return "# No API keys required for this configuration — runs fully zero-cost.";
  }
  return keys.map((k) => `${k}=`).join("\n");
}
