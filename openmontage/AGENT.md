# Operating contract — driving OpenMontage

Read this before running an OpenMontage production. It summarises how the
assistant should behave; the cloned repo's own `AGENT_GUIDE.md`, `CLAUDE.md` and
`PROJECT_CONTEXT.md` are the source of truth — defer to them.

## Where things live (in the cloned OpenMontage repo)

- `pipeline_defs/*.yaml` — the 12 production pipelines (manifests).
- `skills/` — stage-director + technique instructions (read before acting).
- `tools/` — the 52 production tools (video, image, TTS, music, stock, etc.).
- `schemas/` — JSON Schemas; validate tool I/O against these.
- `styles/` — visual style playbooks.
- `remotion-composer/` — React/Remotion composition engine.
- `config.yaml`, `.env` — configuration and provider keys.

## Workflow for every job

1. **Read the manifest** for the chosen pipeline, then the relevant skills.
2. **Research** the topic (web / news / academic) before writing the script.
3. **Script** with explicit voice direction.
4. **Acquire assets** — generate (image/video) or retrieve (stock/archive),
   honouring the budget posture from the brief.
5. **Compose** with Remotion / HyperFrames; add captions and colour grade.
6. **Quality gates** — run pre-compose validation and post-render self-review
   (ffprobe + frame analysis); block substandard renders before presenting.
7. **Audit** — log provider choices, alternatives and reasoning.

## Provider selection

Use OpenMontage's scored selection across quality, cost, control, reliability,
latency, continuity and task-fit. Only choose providers whose keys are present
in `.env`. If none are set, take the **zero-cost path**: Piper TTS, free
archives (Archive.org / Wikimedia / NASA), Remotion + FFmpeg.

## Handy targets

```bash
make preflight        # tool registry + available provider menu (JSON)
make test-contracts   # contract tests
make demo-list        # list demo compositions
ffmpeg -version       # confirm the system dependency
```

## Briefs

Briefs are authored in the **OpenMontage Studio** control panel (`/studio` in
the companion web app) and pasted here. A brief names the pipeline, length,
aspect ratio, style, language, voice, music/captions, budget posture, the
configured providers, and any reference video to differentiate from.
