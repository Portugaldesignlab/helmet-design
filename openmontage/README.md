# OpenMontage integration

This folder wires up [**OpenMontage**](https://github.com/calesthio/OpenMontage)
— an open-source, **agent-driven** video-production system (12 pipelines, 52
tools, 500+ skills) — alongside this project, plus a **web control panel** for
composing production briefs.

## Why it's set up this way

OpenMontage is **not a web service**: it has no HTTP API or UI. Your AI coding
assistant (Claude Code / Cursor / Copilot / Windsurf) reads its manifests and
*is* the orchestrator. So "an interface" here means two things:

1. **A Studio control panel** (a route in this app) that helps you assemble a
   precise *brief* + the providers and `.env` it needs — then you paste that
   into the assistant driving the OpenMontage repo.
2. **Install/config scaffolding** (this folder) that clones and sets up
   OpenMontage on a machine with normal network access.

> Note: this repo's hosted/sandbox environment blocks cloning `calesthio/OpenMontage`
> (egress policy), so run the install steps below on your own machine.

## 1 · Open the Studio

```bash
bun install
bun dev
```

Then visit **`/studio`** (linked as "Studio" in the site nav). Pick a pipeline,
fill in the brief, toggle the providers you have keys for, and copy the
generated brief + `.env` snippet.

## 2 · Install OpenMontage

On a machine with unrestricted outbound network access:

```bash
bash openmontage/setup.sh           # clones OpenMontage + runs `make setup`
# or manually:
git clone https://github.com/calesthio/OpenMontage.git
cd OpenMontage && make setup
```

Requirements: **Python 3.10+**, **Node 18+**, **FFmpeg** (system package).
Optional GPU video generation: `make install-gpu`.

## 3 · Configure keys

Copy [`./.env.example`](./.env.example) into the cloned `OpenMontage/.env` and
fill in only the providers you use. Everything is optional — with no keys it
runs **fully zero-cost** (Piper TTS, Archive.org / Wikimedia footage, Remotion +
FFmpeg).

## 4 · Run a production

Open the cloned `OpenMontage` folder in your AI assistant and paste the brief
from the Studio. See [`AGENT.md`](./AGENT.md) for the operating contract the
assistant should follow.

## Files

| File | Purpose |
| --- | --- |
| `setup.sh` | Clone + install OpenMontage (`make setup`, with manual fallback). |
| `.env.example` | Provider key template mirroring OpenMontage's `.env`. |
| `AGENT.md` | Operating contract for the assistant that drives OpenMontage. |
