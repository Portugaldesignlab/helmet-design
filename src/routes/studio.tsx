import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  Film,
  ArrowLeft,
  Copy,
  Check,
  Terminal,
  Sparkles,
  BookOpen,
  Wand2,
} from "lucide-react";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  PIPELINES,
  PROVIDERS,
  STYLES,
  ASPECT_RATIOS,
  BUDGET_TIERS,
  VOICE_STYLES,
  CATEGORY_LABEL,
  type ProviderCategory,
} from "@/lib/openmontage/data";
import {
  DEFAULT_CONFIG,
  buildBrief,
  buildEnvSnippet,
  requiredEnvKeys,
  type BriefConfig,
} from "@/lib/openmontage/brief";

export const Route = createFileRoute("/studio")({
  head: () => ({
    meta: [
      { title: "OpenMontage Studio — Production Control Panel" },
      {
        name: "description",
        content:
          "Compose a video production brief for the OpenMontage agentic pipeline: pick a pipeline, configure style and providers, and generate the brief + setup to drive it.",
      },
    ],
  }),
  component: Studio,
});

function Mono({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={`text-mono text-muted-foreground ${className}`}>
      {children}
    </span>
  );
}

function CopyButton({
  text,
  label = "Copy",
}: {
  text: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);
  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          toast.success("Copied to clipboard");
          setTimeout(() => setCopied(false), 1500);
        } catch {
          toast.error("Couldn't copy — select and copy manually");
        }
      }}
    >
      {copied ? (
        <Check className="h-3.5 w-3.5" />
      ) : (
        <Copy className="h-3.5 w-3.5" />
      )}
      {copied ? "Copied" : label}
    </Button>
  );
}

function CodeBlock({ code }: { code: string }) {
  return (
    <div className="relative">
      <div className="absolute right-2 top-2">
        <CopyButton text={code} />
      </div>
      <pre className="overflow-x-auto rounded-md border border-border bg-foreground/[0.03] p-4 pr-20 text-xs leading-relaxed font-mono whitespace-pre-wrap break-words">
        {code}
      </pre>
    </div>
  );
}

function Studio() {
  const [cfg, setCfg] = useState<BriefConfig>(DEFAULT_CONFIG);

  const set = <K extends keyof BriefConfig>(key: K, value: BriefConfig[K]) =>
    setCfg((c) => ({ ...c, [key]: value }));

  const pipeline = PIPELINES.find((p) => p.id === cfg.pipelineId)!;
  const brief = useMemo(() => buildBrief(cfg), [cfg]);
  const envSnippet = useMemo(() => buildEnvSnippet(cfg), [cfg]);
  const neededKeys = useMemo(() => requiredEnvKeys(cfg), [cfg]);

  const toggleProvider = (id: string) =>
    setCfg((c) => ({
      ...c,
      enabledProviders: c.enabledProviders.includes(id)
        ? c.enabledProviders.filter((x) => x !== id)
        : [...c.enabledProviders, id],
    }));

  const providersByCat = (cat: ProviderCategory) =>
    PROVIDERS.filter((p) => p.category === cat);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster position="top-center" />

      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-[1500px] items-center justify-between px-6 lg:px-10">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              <Mono className="hidden sm:inline">ZABUR</Mono>
            </Link>
            <span className="h-4 w-px bg-border" />
            <div className="flex items-center gap-2">
              <Film className="h-5 w-5 text-accent" />
              <span className="font-display font-semibold tracking-tight">
                OpenMontage<span className="text-accent"> Studio</span>
              </span>
            </div>
          </div>
          <a
            href="https://github.com/calesthio/OpenMontage"
            target="_blank"
            rel="noreferrer"
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            <Mono>calesthio/OpenMontage ↗</Mono>
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-[1500px] px-6 py-8 lg:px-10">
        <div className="mb-8">
          <Mono>§ Agentic Video Production · Control Panel</Mono>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight lg:text-4xl">
            Compose a production brief
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            OpenMontage is agent-driven — your AI assistant <em>is</em> the
            orchestrator, so there's no server to call. This panel assembles a
            precise brief, the providers to use, and the exact{" "}
            <code className="font-mono text-foreground">.env</code> + setup,
            then you paste it into the assistant running the OpenMontage repo.
          </p>
        </div>

        <Tabs defaultValue="compose" className="w-full">
          <TabsList>
            <TabsTrigger value="compose">
              <Wand2 className="mr-1.5 h-4 w-4" /> Compose
            </TabsTrigger>
            <TabsTrigger value="setup">
              <Terminal className="mr-1.5 h-4 w-4" /> Setup &amp; Install
            </TabsTrigger>
            <TabsTrigger value="reference">
              <BookOpen className="mr-1.5 h-4 w-4" /> Reference
            </TabsTrigger>
          </TabsList>

          {/* ---------------- COMPOSE ---------------- */}
          <TabsContent value="compose" className="mt-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_minmax(380px,460px)]">
              {/* LEFT: config */}
              <div className="space-y-6">
                {/* Pipeline picker */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">1 · Pipeline</CardTitle>
                    <CardDescription>
                      Pick one of the 12 production pipelines (
                      <code className="font-mono">
                        pipeline_defs/{cfg.pipelineId}.yaml
                      </code>
                      ).
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
                      {PIPELINES.map((p) => {
                        const active = p.id === cfg.pipelineId;
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => {
                              set("pipelineId", p.id);
                              set("durationSec", p.defaultDuration);
                            }}
                            className={`group rounded-md border p-3 text-left transition-colors ${
                              active
                                ? "border-accent bg-accent/5"
                                : "border-border hover:border-foreground/40 hover:bg-muted"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium">
                                {p.name}
                              </span>
                              {active && (
                                <Check className="h-4 w-4 text-accent" />
                              )}
                            </div>
                            <p className="mt-1 text-xs leading-snug text-muted-foreground">
                              {p.blurb}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>

                {/* Brief */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">2 · Brief</CardTitle>
                    <CardDescription>
                      What is this video about, and how should it feel?
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-5">
                    <div className="space-y-2">
                      <Label htmlFor="topic">Topic / prompt</Label>
                      <Textarea
                        id="topic"
                        rows={3}
                        placeholder="e.g. A 60-second explainer on how passive cooling works in modern construction helmets."
                        value={cfg.topic}
                        onChange={(e) => set("topic", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label>Target length</Label>
                        <Mono>{cfg.durationSec}s</Mono>
                      </div>
                      <Slider
                        min={10}
                        max={300}
                        step={5}
                        value={[cfg.durationSec]}
                        onValueChange={(v) => set("durationSec", v[0])}
                      />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label>Aspect ratio</Label>
                        <Select
                          value={cfg.aspectRatio}
                          onValueChange={(v) => set("aspectRatio", v)}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {ASPECT_RATIOS.map((a) => (
                              <SelectItem key={a.id} value={a.id}>
                                {a.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Visual style</Label>
                        <Select
                          value={cfg.styleId}
                          onValueChange={(v) => set("styleId", v)}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {STYLES.map((s) => (
                              <SelectItem key={s.id} value={s.id}>
                                {s.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Voiceover</Label>
                        <Select
                          value={cfg.voiceStyle}
                          onValueChange={(v) => set("voiceStyle", v)}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {VOICE_STYLES.map((v) => (
                              <SelectItem key={v} value={v}>
                                {v}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lang">Language</Label>
                        <Input
                          id="lang"
                          value={cfg.language}
                          onChange={(e) => set("language", e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-6">
                      <label className="flex items-center gap-2 text-sm">
                        <Switch
                          checked={cfg.music}
                          onCheckedChange={(v) => set("music", v)}
                        />
                        Music score
                      </label>
                      <label className="flex items-center gap-2 text-sm">
                        <Switch
                          checked={cfg.captions}
                          onCheckedChange={(v) => set("captions", v)}
                        />
                        Burned-in captions
                      </label>
                    </div>

                    <div className="space-y-2">
                      <Label>Budget posture</Label>
                      <div className="grid gap-2 sm:grid-cols-3">
                        {BUDGET_TIERS.map((b) => {
                          const active = b.id === cfg.budgetId;
                          return (
                            <button
                              key={b.id}
                              type="button"
                              onClick={() => set("budgetId", b.id)}
                              className={`rounded-md border p-3 text-left transition-colors ${
                                active
                                  ? "border-accent bg-accent/5"
                                  : "border-border hover:border-foreground/40 hover:bg-muted"
                              }`}
                            >
                              <div className="text-sm font-medium">
                                {b.name}
                              </div>
                              <p className="mt-1 text-xs leading-snug text-muted-foreground">
                                {b.desc}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="ref">Reference video (optional)</Label>
                      <Input
                        id="ref"
                        placeholder="https://… — the agent analyses it, then differentiates"
                        value={cfg.referenceUrl}
                        onChange={(e) => set("referenceUrl", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="notes">Extra direction (optional)</Label>
                      <Textarea
                        id="notes"
                        rows={2}
                        placeholder="Brand colours, must-include shots, tone, things to avoid…"
                        value={cfg.notes}
                        onChange={(e) => set("notes", e.target.value)}
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Providers */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">
                      3 · Providers you have keys for
                    </CardTitle>
                    <CardDescription>
                      Enable only what you've configured. Free / zero-cost
                      options are pre-selected and marked{" "}
                      <Badge variant="secondary" className="ml-1 align-middle">
                        free
                      </Badge>
                      .
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-5">
                    {(Object.keys(CATEGORY_LABEL) as ProviderCategory[]).map(
                      (cat) => (
                        <div key={cat}>
                          <Mono>{CATEGORY_LABEL[cat]}</Mono>
                          <div className="mt-2 grid gap-2 sm:grid-cols-2">
                            {providersByCat(cat).map((p) => {
                              const active = cfg.enabledProviders.includes(
                                p.id,
                              );
                              return (
                                <button
                                  key={p.id}
                                  type="button"
                                  onClick={() => toggleProvider(p.id)}
                                  className={`flex items-start gap-2 rounded-md border p-2.5 text-left transition-colors ${
                                    active
                                      ? "border-accent bg-accent/5"
                                      : "border-border hover:border-foreground/40 hover:bg-muted"
                                  }`}
                                >
                                  <span
                                    className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border ${
                                      active
                                        ? "border-accent bg-accent text-accent-foreground"
                                        : "border-border"
                                    }`}
                                  >
                                    {active && <Check className="h-3 w-3" />}
                                  </span>
                                  <span className="min-w-0">
                                    <span className="flex flex-wrap items-center gap-1.5 text-sm font-medium">
                                      {p.name}
                                      {p.free && (
                                        <Badge
                                          variant="secondary"
                                          className="text-[10px]"
                                        >
                                          free
                                        </Badge>
                                      )}
                                    </span>
                                    <span className="block text-xs text-muted-foreground">
                                      {p.envKeys.length
                                        ? p.envKeys.join(", ")
                                        : p.note || "no key"}
                                    </span>
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ),
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* RIGHT: output */}
              <div className="space-y-6 lg:sticky lg:top-20 lg:self-start">
                <Card className="border-accent/40">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center gap-2 text-base">
                        <Sparkles className="h-4 w-4 text-accent" /> Generated
                        brief
                      </CardTitle>
                      <CopyButton text={brief} label="Copy brief" />
                    </div>
                    <CardDescription>
                      Paste this into the AI assistant driving the OpenMontage
                      repo.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <pre className="max-h-[420px] overflow-auto rounded-md border border-border bg-foreground/[0.03] p-4 text-xs leading-relaxed font-mono whitespace-pre-wrap break-words">
                      {brief}
                    </pre>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base">
                        .env keys needed
                      </CardTitle>
                      <CopyButton text={envSnippet} label="Copy .env" />
                    </div>
                    <CardDescription>
                      {neededKeys.length
                        ? `${neededKeys.length} key(s) for your selected providers.`
                        : "Nothing required — this config runs fully zero-cost."}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <CodeBlock code={envSnippet} />
                  </CardContent>
                </Card>

                <div className="rounded-md border border-border bg-muted/40 p-4">
                  <Mono>Pipeline</Mono>
                  <div className="mt-1 text-sm font-medium">
                    {pipeline.name}
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {pipeline.blurb}
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* ---------------- SETUP ---------------- */}
          <TabsContent value="setup" className="mt-6">
            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">
                    Install OpenMontage (on your machine)
                  </CardTitle>
                  <CardDescription>
                    Run these where outbound network access isn't restricted.
                    Requires Python 3.10+, Node 18+ and FFmpeg.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <CodeBlock
                    code={`git clone https://github.com/calesthio/OpenMontage.git
cd OpenMontage
make setup        # pip install + remotion-composer npm i + piper-tts + .env`}
                  />
                  <p className="text-xs text-muted-foreground">
                    Or run the helper bundled in this repo, which does the clone
                    + setup for you:
                  </p>
                  <CodeBlock code={`bash openmontage/setup.sh`} />
                  <div>
                    <Mono>Optional — local GPU video generation</Mono>
                    <div className="mt-2">
                      <CodeBlock
                        code={`make install-gpu
echo "VIDEO_GEN_LOCAL_ENABLED=true" >> .env`}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">
                    Verify &amp; drive
                  </CardTitle>
                  <CardDescription>
                    Confirm the toolchain, then hand it your brief.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <CodeBlock
                    code={`ffmpeg -version          # system dependency
make preflight           # tool registry + provider menu (JSON)
make test-contracts      # sanity-check the install`}
                  />
                  <ol className="list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
                    <li>
                      Open the cloned{" "}
                      <code className="font-mono">OpenMontage</code> folder in
                      Claude Code / Cursor / Copilot.
                    </li>
                    <li>
                      Fill in the keys from the <strong>Compose</strong> tab
                      into <code className="font-mono">.env</code>.
                    </li>
                    <li>
                      Paste the generated brief and let the agent run the
                      pipeline.
                    </li>
                  </ol>
                  <div className="rounded-md border border-accent/40 bg-accent/5 p-3 text-xs text-muted-foreground">
                    Zero-cost path: leave keys blank — Piper TTS, Archive.org /
                    Wikimedia footage and Remotion + FFmpeg need no API keys.
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* ---------------- REFERENCE ---------------- */}
          <TabsContent value="reference" className="mt-6">
            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">12 Pipelines</CardTitle>
                  <CardDescription>pipeline_defs/*.yaml</CardDescription>
                </CardHeader>
                <CardContent className="divide-y divide-border">
                  {PIPELINES.map((p) => (
                    <div key={p.id} className="py-2.5 first:pt-0 last:pb-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">{p.name}</span>
                        <code className="font-mono text-[11px] text-muted-foreground">
                          {p.id}
                        </code>
                      </div>
                      <p className="text-xs text-muted-foreground">{p.blurb}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">
                    Providers &amp; env keys
                  </CardTitle>
                  <CardDescription>
                    What each capability can use
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {(Object.keys(CATEGORY_LABEL) as ProviderCategory[]).map(
                    (cat) => (
                      <div key={cat}>
                        <Mono>{CATEGORY_LABEL[cat]}</Mono>
                        <div className="mt-1.5 flex flex-wrap gap-1.5">
                          {providersByCat(cat).map((p) => (
                            <Badge
                              key={p.id}
                              variant={p.free ? "secondary" : "outline"}
                              title={p.envKeys.join(", ") || p.note}
                            >
                              {p.name}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    ),
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
