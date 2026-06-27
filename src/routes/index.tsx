import { createFileRoute, Link } from "@tanstack/react-router";
import helmetHero from "@/assets/helmet-hero.png.asset.json";
import helmetSide from "@/assets/helmet-side.png.asset.json";
import helmetQuarter from "@/assets/helmet-quarter.png.asset.json";
import helmetFront from "@/assets/helmet-front.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ZABUR / 02 — Engineering the Future of Head Protection" },
      {
        name: "description",
        content:
          "Advanced construction helmets designed through research, material intelligence, ergonomic engineering and digital innovation.",
      },
      {
        property: "og:title",
        content: "ZABUR / 02 — Construction Helmet Design Studio",
      },
      {
        property: "og:description",
        content: "Where industrial design meets human protection.",
      },
    ],
  }),
  component: Index,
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

function Crosshair({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M12 0v8M12 16v8M0 12h8M16 12h8" />
    </svg>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* NAV */}
      <header className="fixed top-0 inset-x-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-xl">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 border border-foreground/80 flex items-center justify-center text-mono">
              02
            </div>
            <span className="font-display font-semibold tracking-tight">
              ZABUR<span className="text-accent">.</span>Industrial
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm">
            {["Systems", "R&D Lab", "Materials", "Smart Tech"].map((i) => (
              <a
                key={i}
                href="#"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                {i}
              </a>
            ))}
            <Link
              to="/studio"
              className="text-muted-foreground hover:text-accent transition-colors"
            >
              Studio
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <Mono className="hidden sm:block">EN-001 / V2.4</Mono>
            <button className="text-sm px-4 h-9 bg-foreground text-background hover:bg-accent hover:text-accent-foreground transition-colors">
              Consultation →
            </button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative pt-14 min-h-screen flex items-center">
        <div className="absolute inset-0 blueprint-grid opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/40 to-background pointer-events-none" />

        {/* corner ticks */}
        <div className="absolute top-20 left-6 lg:left-10">
          <Mono>N 51.504° / W 0.087° — Studio Block A</Mono>
        </div>
        <div className="absolute top-20 right-6 lg:right-10 text-right">
          <Mono>Rev. 02 — 2026.06 — Build 412</Mono>
        </div>

        <div className="relative mx-auto max-w-[1400px] w-full px-6 lg:px-10 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center pt-20 pb-24">
          {/* LEFT copy */}
          <div className="lg:col-span-5 space-y-8">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 bg-accent" />
              <Mono>
                Series 02 · Construction Class A · EN 397 / ANSI Z89.1
              </Mono>
            </div>
            <h1 className="text-[clamp(2.6rem,5.4vw,4.6rem)] leading-[0.98] font-semibold tracking-[-0.03em]">
              Engineering the
              <br />
              <span className="italic font-light text-steel">future</span> of
              head
              <br />
              protection.
            </h1>
            <p className="text-base lg:text-lg text-muted-foreground max-w-md leading-relaxed">
              Advanced construction helmets designed through research, material
              intelligence, ergonomic engineering and digital innovation — built
              for the workers shaping tomorrow's world.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button className="group relative h-12 px-6 bg-foreground text-background text-sm font-medium flex items-center gap-3 hover:bg-accent hover:text-accent-foreground transition-colors">
                Explore Helmet Systems
                <span className="inline-block w-6 h-px bg-current group-hover:w-10 transition-all" />
              </button>
              <button className="h-12 px-6 border border-foreground/30 text-sm font-medium hover:border-foreground hover:bg-foreground/5 transition-colors">
                Request Design Consultation
              </button>
            </div>

            <div className="pt-8 grid grid-cols-3 gap-6 border-t border-border max-w-md">
              {[
                ["IMPACT", "2.4kN"],
                ["WEIGHT", "412g"],
                ["VENT FLOW", "+38%"],
              ].map(([k, v]) => (
                <div key={k}>
                  <Mono>{k}</Mono>
                  <div className="text-xl font-display font-semibold mt-1">
                    {v}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT helmet visual */}
          <div className="lg:col-span-7 relative">
            <div className="relative aspect-[4/5] max-w-[640px] mx-auto">
              {/* tech frame */}
              <div className="absolute inset-0 border border-border" />
              <Crosshair className="absolute -top-3 -left-3 w-6 h-6 text-steel" />
              <Crosshair className="absolute -top-3 -right-3 w-6 h-6 text-steel" />
              <Crosshair className="absolute -bottom-3 -left-3 w-6 h-6 text-steel" />
              <Crosshair className="absolute -bottom-3 -right-3 w-6 h-6 text-steel" />

              <div className="absolute inset-0 blueprint-grid-fine" />
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-steel/10 to-transparent animate-scan-sweep" />
              </div>

              {/* helmet */}
              <div className="absolute inset-0 flex items-center justify-center">
                <img
                  src={helmetHero.url}
                  alt="ZABUR 02 construction safety helmet — gray composite shell with transparent impact visor and integrated sensors"
                  className="w-[112%] max-w-none animate-float-helmet drop-shadow-[0_40px_60px_oklch(0.2_0.02_250/0.25)]"
                />
              </div>

              {/* annotations */}
              <div className="absolute top-10 -left-2 lg:-left-16 flex items-center gap-2">
                <div className="w-12 lg:w-20 h-px bg-foreground/40" />
                <div className="text-right">
                  <Mono>A-01</Mono>
                  <div className="text-xs">Aero vent channel</div>
                </div>
              </div>
              <div className="absolute top-1/2 -right-2 lg:-right-20 flex items-center gap-2">
                <div className="text-left">
                  <Mono>B-04</Mono>
                  <div className="text-xs">Polycarbonate visor</div>
                </div>
                <div className="w-12 lg:w-20 h-px bg-foreground/40" />
              </div>
              <div className="absolute bottom-12 -left-2 lg:-left-20 flex items-center gap-2">
                <div className="w-12 lg:w-20 h-px bg-accent" />
                <div className="text-right">
                  <Mono className="text-accent">C-07</Mono>
                  <div className="text-xs">Impact sensor array</div>
                </div>
              </div>

              {/* spec readout */}
              <div className="absolute -bottom-6 right-0 bg-background border border-border px-3 py-2 flex items-center gap-3">
                <span className="w-1.5 h-1.5 bg-accent animate-pulse" />
                <Mono>LIVE TELEMETRY — 24.6°C / 1013 hPa</Mono>
              </div>
            </div>
          </div>
        </div>

        {/* ticker */}
        <div className="absolute bottom-0 inset-x-0 border-t border-border bg-background/80 backdrop-blur overflow-hidden">
          <div className="flex animate-ticker py-3 whitespace-nowrap">
            {Array.from({ length: 2 }).map((_, k) => (
              <div
                key={k}
                className="flex items-center gap-12 pr-12 text-mono text-muted-foreground"
              >
                {[
                  "ISO 9001 CERTIFIED MANUFACTURING",
                  "EN 397 EUROPEAN STANDARD",
                  "ANSI Z89.1 TYPE I CLASS E",
                  "CARBON-NEUTRAL TOOLING",
                  "RECYCLED HDPE SHELL — 64%",
                  "MIT MATERIALS LAB PARTNERSHIP",
                  "TÜV RHEINLAND APPROVED",
                ].map((t, i) => (
                  <span key={i} className="flex items-center gap-12">
                    <span>◆ {t}</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="relative border-y border-border">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-20 grid md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-border">
          {[
            [
              "50+",
              "Helmet Concepts Developed",
              "Iterative R&D across 12 industries",
            ],
            [
              "100%",
              "Safety Compliance Focus",
              "EN, ANSI & ISO certified pipelines",
            ],
            [
              "20+",
              "Advanced Materials Tested",
              "From carbon weave to bio-composite",
            ],
            [
              "Global",
              "Industrial Design Expertise",
              "Studios in London, Tokyo, Berlin",
            ],
          ].map(([n, t, d], i) => (
            <div
              key={t}
              className="px-0 md:px-8 py-8 md:py-0 first:pl-0 last:pr-0"
            >
              <Mono>0{i + 1} / 04</Mono>
              <div className="mt-4 text-5xl lg:text-6xl font-display font-semibold tracking-tight">
                {n}
              </div>
              <div className="mt-3 font-medium">{t}</div>
              <div className="mt-1 text-sm text-muted-foreground">{d}</div>
            </div>
          ))}
        </div>
      </section>

      {/* SYSTEMS */}
      <section className="relative">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-28">
          <div className="flex items-end justify-between mb-16 flex-wrap gap-6">
            <div>
              <Mono>§ 02 — Product Systems</Mono>
              <h2 className="mt-4 text-4xl lg:text-5xl font-semibold max-w-2xl leading-[1.05]">
                Three platforms.
                <br />
                One philosophy of{" "}
                <span className="italic font-light text-steel">protection</span>
                .
              </h2>
            </div>
            <a
              href="#"
              className="text-sm border-b border-foreground pb-1 hover:text-accent hover:border-accent"
            >
              View full catalogue →
            </a>
          </div>

          <div className="grid lg:grid-cols-3 gap-px bg-border">
            {[
              {
                id: "01",
                name: "FORGE / Heavy Civil",
                img: helmetSide.url,
                desc: "Reinforced composite shell for steel erection, tunnelling and high-impact ground works.",
                weight: "498g",
                tag: "TYPE II",
              },
              {
                id: "02",
                name: "AXIS / High-Rise",
                img: helmetQuarter.url,
                desc: "Lightweight aero-vent system engineered for elevated, long-shift wear at altitude.",
                weight: "412g",
                tag: "EN 12492",
              },
              {
                id: "03",
                name: "VOLT / Smart Crew",
                img: helmetFront.url,
                desc: "Sensor-integrated platform with proximity, impact telemetry and crew comms.",
                weight: "456g",
                tag: "IoT-READY",
              },
            ].map((p) => (
              <div key={p.id} className="group bg-background p-8 flex flex-col">
                <div className="flex items-start justify-between">
                  <Mono>SYS-{p.id}</Mono>
                  <span className="text-mono border border-border px-2 py-0.5">
                    {p.tag}
                  </span>
                </div>
                <div className="relative aspect-square my-6 blueprint-grid-fine border border-border overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.name}
                    className="absolute inset-0 w-full h-full object-contain p-6 group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <h3 className="text-xl font-semibold">{p.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground flex-1">
                  {p.desc}
                </p>
                <div className="mt-6 pt-6 border-t border-border flex items-center justify-between">
                  <div>
                    <Mono>SHELL WEIGHT</Mono>
                    <div className="font-display font-semibold">{p.weight}</div>
                  </div>
                  <button className="text-sm flex items-center gap-2 group-hover:text-accent">
                    Inspect{" "}
                    <span className="inline-block w-4 h-px bg-current" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MATERIAL INNOVATION */}
      <section className="relative bg-foreground text-background">
        <div className="absolute inset-0 blueprint-grid opacity-10" />
        <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10 py-28 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <Mono className="text-background/60">
              § 03 — Material Intelligence
            </Mono>
            <h2 className="mt-4 text-4xl lg:text-5xl font-semibold leading-[1.05]">
              Composites tested at the molecular layer.
            </h2>
            <p className="mt-6 text-background/70 leading-relaxed max-w-md">
              Every shell begins in our materials lab — where bio-resins, aramid
              weaves and recycled HDPE are stress-tested against tomorrow's site
              conditions.
            </p>
            <div className="mt-10 space-y-px">
              {[
                ["Aramid Fiber Weave", 94],
                ["Recycled HDPE Shell", 78],
                ["Bio-Resin Matrix", 86],
                ["EPS Crush Liner", 91],
              ].map(([m, v]) => (
                <div
                  key={m as string}
                  className="py-4 border-t border-background/10 flex items-center gap-6"
                >
                  <Mono className="text-background/50 w-24">{m}</Mono>
                  <div className="flex-1 h-px bg-background/10 relative">
                    <div
                      className="absolute inset-y-0 left-0 bg-accent"
                      style={{ width: `${v}%`, height: "2px", top: "-1px" }}
                    />
                  </div>
                  <span className="font-mono text-sm">{v}/100</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 relative">
            <div className="relative aspect-square max-w-[560px] mx-auto border border-background/20">
              <div className="absolute inset-0 blueprint-grid-fine opacity-30" />
              <img
                src={helmetQuarter.url}
                alt="Exploded view of helmet materials"
                className="absolute inset-0 w-full h-full object-contain p-8"
              />
              {[
                {
                  t: "1",
                  l: "Polycarbonate shell · 3.2mm",
                  pos: "top-6 left-6",
                },
                {
                  t: "2",
                  l: "Aramid impact band",
                  pos: "top-1/3 right-6 text-right",
                },
                { t: "3", l: "EPS energy liner", pos: "bottom-1/3 left-6" },
                {
                  t: "4",
                  l: "Antimicrobial harness",
                  pos: "bottom-6 right-6 text-right",
                },
              ].map((a) => (
                <div
                  key={a.t}
                  className={`absolute ${a.pos} flex items-center gap-2 ${a.pos.includes("right") ? "flex-row-reverse" : ""}`}
                >
                  <div className="w-7 h-7 border border-background/40 rounded-full flex items-center justify-center text-mono">
                    {a.t}
                  </div>
                  <div className="text-xs text-background/70 max-w-[140px]">
                    {a.l}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SMART TECH */}
      <section className="relative">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-28">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div className="lg:sticky lg:top-24">
              <Mono>§ 04 — Smart Helmet Technology</Mono>
              <h2 className="mt-4 text-4xl lg:text-5xl font-semibold leading-[1.05]">
                Awareness as
                <br />a{" "}
                <span className="italic font-light text-steel">
                  safety surface
                </span>
                .
              </h2>
              <p className="mt-6 text-muted-foreground max-w-md leading-relaxed">
                Embedded sensors and a low-power mesh radio turn every helmet
                into a live data point on the construction digital twin.
              </p>
              <div className="mt-10 inline-flex items-center gap-3 px-4 h-11 bg-foreground text-background">
                <span className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
                <Mono>Live on 142 sites worldwide</Mono>
              </div>
            </div>
            <div className="space-y-px bg-border">
              {[
                [
                  "Impact Telemetry",
                  "9-axis IMU detects falls and lateral strikes above 1.8kN; auto-alerts supervisor within 4s.",
                ],
                [
                  "Proximity Mesh",
                  "UWB radios maintain a 12m exclusion bubble around heavy machinery operators.",
                ],
                [
                  "Vitals Layer",
                  "Optional inner-band reads core temp and heart-rate variability to flag heat stress.",
                ],
                [
                  "Crew Comms",
                  "Bone-conduction audio + push-to-talk over LTE-M for noisy environments.",
                ],
              ].map(([t, d], i) => (
                <div
                  key={t}
                  className="bg-background p-8 hover:bg-muted transition-colors"
                >
                  <div className="flex items-baseline justify-between">
                    <Mono>F-0{i + 1}</Mono>
                    <Crosshair className="w-3 h-3 text-steel" />
                  </div>
                  <h3 className="mt-3 text-xl font-semibold">{t}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {d}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CASE STUDIES */}
      <section className="relative border-t border-border bg-secondary/40">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-28">
          <Mono>§ 05 — Case Studies</Mono>
          <h2 className="mt-4 text-4xl lg:text-5xl font-semibold max-w-3xl leading-[1.05]">
            Built with the crews shaping skylines.
          </h2>
          <div className="mt-16 grid md:grid-cols-3 gap-8">
            {[
              {
                c: "Skanska / Nordic",
                p: "Helsinki Tower B",
                n: "2,400 units deployed",
                img: helmetSide.url,
              },
              {
                c: "Bouygues Bâtiment",
                p: "Grand Paris Express",
                n: "Tunnelling crew kit",
                img: helmetQuarter.url,
              },
              {
                c: "Obayashi Tokyo",
                p: "Toranomon Hills Phase IV",
                n: "Smart Crew rollout",
                img: helmetFront.url,
              },
            ].map((s) => (
              <article key={s.p} className="group">
                <div className="aspect-[4/5] bg-background border border-border blueprint-grid-fine overflow-hidden relative">
                  <img
                    src={s.img}
                    alt={s.p}
                    className="absolute inset-0 w-full h-full object-contain p-10 group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <Mono>{s.c}</Mono>
                  <Mono>2026</Mono>
                </div>
                <h3 className="mt-2 text-lg font-semibold">{s.p}</h3>
                <p className="text-sm text-muted-foreground">{s.n}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-32">
          <div className="relative border border-border p-10 lg:p-20 overflow-hidden">
            <div className="absolute inset-0 blueprint-grid opacity-50" />
            <div className="relative grid lg:grid-cols-12 gap-10 items-end">
              <div className="lg:col-span-8">
                <Mono>§ 06 — Studio Engagement</Mono>
                <h2 className="mt-6 text-4xl lg:text-6xl font-semibold leading-[1] tracking-[-0.03em]">
                  Where industrial design
                  <br />
                  meets{" "}
                  <span className="italic font-light text-steel">
                    human protection
                  </span>
                  .
                </h2>
                <p className="mt-8 text-muted-foreground max-w-xl leading-relaxed">
                  Partner with our studio on a bespoke helmet program — from
                  material selection and ergonomic research through to
                  manufacturing handover.
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-col gap-3">
                <button className="h-14 bg-foreground text-background text-sm font-medium px-6 flex items-center justify-between hover:bg-accent hover:text-accent-foreground transition-colors">
                  Book a studio call <span>→</span>
                </button>
                <button className="h-14 border border-foreground/30 text-sm font-medium px-6 flex items-center justify-between hover:border-foreground">
                  Download capability deck <span>↓</span>
                </button>
                <Mono className="mt-2">
                  studio@zabur.industrial · +44 020 7946 0102
                </Mono>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-12 flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 border border-foreground/80 flex items-center justify-center text-mono">
              02
            </div>
            <span className="text-sm">
              © 2026 ZABUR Industrial — All systems reserved.
            </span>
          </div>
          <div className="flex items-center gap-8">
            <Mono>Compliance</Mono>
            <Mono>Privacy</Mono>
            <Mono>Press</Mono>
            <Mono className="text-accent">● Operational</Mono>
          </div>
        </div>
      </footer>
    </div>
  );
}
