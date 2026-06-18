import {
  Archive,
  ArrowRight,
  Blocks,
  Cpu,
  Database,
  Shield,
  Zap,
} from "lucide-react";
import { FlowDiagram } from "@/components/flow-diagram";
import { Nav } from "@/components/nav";

const features = [
  {
    icon: Database,
    title: "Off-chain storage, on-chain logic",
    description:
      "Keep large files on Shadow Drive. Pull only what you need onto Solana, verified by SHA-256 hash before it lands on-chain.",
  },
  {
    icon: Cpu,
    title: "Clockwork automation",
    description:
      "A Geyser-powered worker watches summon events, fetches files from archival storage, and calls upload — no manual relay.",
  },
  {
    icon: Blocks,
    title: "Composable callbacks",
    description:
      "Chain multi-step workflows. Upload triggers an optional Clockwork callback so your program can react to summoned data.",
  },
  {
    icon: Shield,
    title: "Escrowed payments",
    description:
      "Summon locks SHDW tokens proportional to file size. Uploaders get paid on delivery. Metadata PDAs close after a configurable delay.",
  },
  {
    icon: Zap,
    title: "CPI-friendly",
    description:
      "Any Anchor program can CPI into contextx::summon. The graph demo traverses a linked list stored entirely off-chain.",
  },
  {
    icon: Archive,
    title: "Archival by design",
    description:
      "Built for data that outlives a single transaction — logs, graphs, ML weights, audit trails — without bloating account rent.",
  },
];

const codeSnippet = `// CPI into ContextX from your program
contextx::cpi::summon(
    cpi_ctx,
    storage_account,   // Shadow Drive account
    "graph-node.bin",  // filename
    data_len,
    expected_hash,     // SHA-256
    Some(callback),    // optional Clockwork ix
    None,              // unique thread id
    extra_lamports,    // uploader tip
)?;`;

export default function Home() {
  return (
    <>
      <Nav />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
          <div className="grid-bg absolute inset-0 pointer-events-none" />
          <div className="glow-orb absolute top-0 left-1/2 -translate-x-1/2 h-[500px] w-[800px] pointer-events-none" />

          <div className="relative mx-auto max-w-6xl px-6">
            <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-mono text-muted mb-8">
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
              Solana × Shadow Drive × Clockwork
            </div>

            <h1 className="animate-fade-up-delay-1 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl lg:leading-[1.1]">
              Attach an archival hard drive{" "}
              <span className="text-accent">to Solana</span>
            </h1>

            <p className="animate-fade-up-delay-2 mt-6 max-w-2xl text-lg text-muted leading-relaxed">
              ContextX lets programs summon data from Shadow Drive onto-chain.
              Store terabytes off-chain. Verify, pay, and execute — all in one
              composable flow.
            </p>

            <div className="animate-fade-up-delay-3 mt-10 flex flex-wrap gap-3">
              <a
                href="#get-started"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-background hover:bg-accent-dim transition-colors"
              >
                Get started
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-foreground hover:border-foreground/20 hover:bg-surface transition-colors"
              >
                See the flow
              </a>
            </div>

            <div className="mt-16 grid grid-cols-3 gap-6 max-w-lg text-sm">
              {[
                { value: "summon", label: "Request data" },
                { value: "upload", label: "Verify & store" },
                { value: "callback", label: "Run logic" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-mono text-accent">{stat.value}</div>
                  <div className="mt-0.5 text-muted text-xs">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="border-t border-border py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                How it works
              </h2>
              <p className="mt-4 text-muted leading-relaxed">
                A program calls{" "}
                <code className="font-mono text-sm text-accent bg-accent/10 px-1.5 py-0.5 rounded">
                  summon
                </code>
                . ContextX creates a metadata PDA, locks SHDW payment, and
                records the expected hash. Clockwork fetches the file, uploads
                it on-chain, runs your callback, then schedules cleanup.
              </p>
            </div>

            <div className="mt-12">
              <FlowDiagram />
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-3">
              {[
                {
                  step: "01",
                  title: "Summon",
                  body: "Your program CPIs summon with storage account, filename, hash, and optional callback instruction.",
                },
                {
                  step: "02",
                  title: "Fetch & upload",
                  body: "Clockwork worker pulls from shdw-drive.genesysgo.net, verifies SHA-256, writes bytes to the metadata PDA.",
                },
                {
                  step: "03",
                  title: "Callback & delete",
                  body: "On success, your callback runs via Clockwork thread. After a delay, the metadata account closes and rent returns.",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="rounded-xl border border-border bg-surface p-6"
                >
                  <span className="font-mono text-xs text-accent">{item.step}</span>
                  <h3 className="mt-3 font-medium">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="border-t border-border py-20 sm:py-28 bg-surface/50">
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Built for programs that need context
              </h2>
              <p className="mt-4 text-muted leading-relaxed">
                Most on-chain data is tiny. ContextX is for everything else —
                files too large for account rent, too permanent for oracles, too
                structured for memos.
              </p>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="group rounded-xl border border-border bg-background p-6 transition-colors hover:border-accent/20"
                >
                  <feature.icon className="h-5 w-5 text-accent" />
                  <h3 className="mt-4 font-medium">{feature.title}</h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Code */}
        <section className="border-t border-border py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  One CPI. Full pipeline.
                </h2>
                <p className="mt-4 text-muted leading-relaxed">
                  Integrate from any Anchor program. The graph demo chains
                  summons across a cyclic linked list — Alice, Bob, Carol, Dave
                  — with each node stored on Shadow Drive and hashed on-chain.
                </p>
                <ul className="mt-6 space-y-2 text-sm text-muted">
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    <span>
                      <code className="font-mono text-foreground">contextx</code>{" "}
                      — core summon / upload / delete program
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    <span>
                      <code className="font-mono text-foreground">contextx-demo</code>{" "}
                      — minimal print-after-summon example
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    <span>
                      <code className="font-mono text-foreground">graph-demo-onchain</code>{" "}
                      — chained callbacks over off-chain graph
                    </span>
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-border bg-surface overflow-hidden">
                <div className="flex items-center gap-2 border-b border-border px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber/60" />
                  <span className="h-2.5 w-2.5 rounded-full bg-accent/60" />
                  <span className="ml-2 font-mono text-xs text-muted">summon.rs</span>
                </div>
                <pre className="overflow-x-auto p-5 text-sm leading-relaxed">
                  <code className="font-mono text-muted whitespace-pre">
                    {codeSnippet}
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* Get started */}
        <section id="get-started" className="border-t border-border py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <div className="rounded-2xl border border-border bg-surface p-8 sm:p-12">
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Run on localnet
              </h2>
              <p className="mt-4 max-w-2xl text-muted leading-relaxed">
                ContextX requires a modified Clockwork fork with the Shadow
                Drive Geyser plugin. Build programs with Anchor, spin up
                localnet, then run the graph demo.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  "git clone && anchor build",
                  "clockwork localnet --bpf-program ... contextx.so",
                  "cargo run --release --bin graph",
                ].map((cmd, i) => (
                  <div
                    key={cmd}
                    className="flex items-center gap-4 rounded-lg border border-border bg-background px-4 py-3"
                  >
                    <span className="font-mono text-xs text-accent shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <code className="font-mono text-sm text-muted">{cmd}</code>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="https://github.com/Himmu09c5z/ContextX"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-background hover:bg-accent-dim transition-colors"
                >
                  View on GitHub
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="https://github.com/genesysgo/clockwork/tree/sdrive"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-foreground hover:bg-surface-raised transition-colors"
                >
                  Clockwork sdrive branch
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
          <div className="flex items-center gap-2 text-sm text-muted">
            <span className="flex h-6 w-6 items-center justify-center rounded bg-accent/10 text-accent font-mono text-[10px]">
              CX
            </span>
            ContextX — summon off-chain context onto Solana
          </div>
          <p className="text-xs text-muted font-mono">
            G6xPudzNNM8CwfLHC9ByzrF67LcwyiRe4t9vHg34eqpR
          </p>
        </div>
      </footer>
    </>
  );
}