import { Section } from "@/components/Section";

interface ConvergenceItem {
  label: string;
  description: string;
}

const CONVERGENCE_ITEMS: ConvergenceItem[] = [
  {
    label: "Caffeine AI on ICP",
    description:
      "Deploying autonomous AI agents directly on the Internet Computer, where models, memory, and orchestration run as tamper-proof canisters with no cloud dependency.",
  },
  {
    label: "FVM / Filecoin",
    description:
      "Grounding verifiable, content-addressed storage and compute on the Filecoin Virtual Machine, so data integrity and provenance are provable at the protocol layer.",
  },
  {
    label: "Stellar's VM",
    description:
      "Bringing fast, low-cost settlement and smart-contract execution to the stack through Stellar's virtual machine, enabling frictionless cross-border value flows.",
  },
  {
    label: "Quant's Overledger",
    description:
      "Orchestrating multi-chain interoperability with Overledger, connecting otherwise siloed ledgers into a single, coherent operating surface.",
  },
  {
    label: "Hyperledger",
    description:
      "Leveraging enterprise-grade, permissioned frameworks to deliver the governance, identity, and auditability that production networks demand.",
  },
  {
    label: "Convergence",
    description:
      "The point where these protocols meet: a unified architecture that fuses AI, storage, settlement, interoperability, and enterprise trust into one operating system.",
  },
];

export function Convergence() {
  return (
    <Section
      id="convergence"
      eyebrow="Convergence"
      title="Architect of Convergence"
    >
      <div className="grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {CONVERGENCE_ITEMS.map((item) => (
          <article
            key={item.label}
            data-ocid="convergence.card"
            className="bg-background p-8 md:p-10"
          >
            <h3 className="font-display text-lg font-bold uppercase tracking-tight text-foreground">
              {item.label}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {item.description}
            </p>
          </article>
        ))}
      </div>
    </Section>
  );
}
