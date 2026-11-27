import { Section } from "./Section";

const PILLARS = [
  {
    index: "01",
    title: "Digital Twins",
    body: "Every defense asset — platform, subsystem, or program — is mirrored as a live digital twin. The twin carries a continuous record of configuration, cost, and lifecycle state, so what is contracted is always what is delivered.",
  },
  {
    index: "02",
    title: "Immutable Ledger",
    body: "Cost and lifecycle data are written to an append-only ledger. Once recorded, a line item cannot be silently altered or backdated, giving auditors a tamper-evident chain of record from contract to closeout.",
  },
  {
    index: "03",
    title: "Procurement Transparency",
    body: "Programs, budgets, and delivery milestones are reconciled against the ledger in real time. Stakeholders see where money goes and why, turning opaque procurement into an accountable, verifiable process.",
  },
] as const;

const LEDGER_ROWS = [
  { label: "Contract Value", value: "$2.4B" },
  { label: "Committed", value: "$1.1B" },
  { label: "Disbursed", value: "$0.9B" },
  { label: "Variance", value: "0.4%" },
] as const;

export function Defense() {
  return (
    <Section
      id="defense"
      eyebrow="Defense Transparency"
      title="Digital twins on an immutable ledger bring accountability to defense procurement."
    >
      <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col gap-8">
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
            Defense procurement has long been a black box — cost overruns,
            opaque supply chains, and lifecycle data scattered across
            disconnected systems. Our solution collapses that opacity by binding
            every program to a verifiable digital twin and an immutable ledger
            of record.
          </p>

          <div className="flex flex-col border-t border-border">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="grid grid-cols-[auto_1fr] gap-6 border-b border-border py-6"
              >
                <span className="label-micro pt-1 text-muted-foreground">
                  {pillar.index}
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold tracking-tight text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 max-w-md leading-relaxed text-muted-foreground">
                    {pillar.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <div className="hairline bg-card">
            <div className="border-b border-border px-6 py-5">
              <p className="label-micro text-muted-foreground">
                Live Program Ledger
              </p>
              <p className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground">
                Sentinel Airframe Program
              </p>
            </div>

            <div className="divide-y divide-border">
              {LEDGER_ROWS.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between px-6 py-4"
                >
                  <span className="text-sm text-muted-foreground">
                    {row.label}
                  </span>
                  <span className="font-mono text-sm text-foreground">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3 border-t border-border px-6 py-4">
              <span className="h-2 w-2 rounded-full bg-primary" />
              <span className="label-micro text-foreground">
                Ledger Verified
              </span>
            </div>
          </div>

          <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
            A representative ledger view. Every figure is anchored to an
            immutable record, so cost and lifecycle claims can be traced to
            their source — and challenged when they cannot.
          </p>
        </div>
      </div>
    </Section>
  );
}
