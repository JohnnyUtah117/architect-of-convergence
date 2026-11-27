import { Section } from "@/components/Section";

interface StackLayer {
  index: string;
  name: string;
  description: string;
}

const STACK_LAYERS: StackLayer[] = [
  {
    index: "01",
    name: "Identity",
    description:
      "Self-sovereign identity removes the platform as the arbiter of who you are. Credentials are held and presented by the individual, verified cryptographically, so no intermediary can revoke, surveil, or monetize your identity.",
  },
  {
    index: "02",
    name: "Consensus",
    description:
      "The ledger layer removes the need to trust a single record-keeper. Distributed consensus makes the canonical state of the system verifiable by anyone, eliminating the counterparty risk of a centralized database.",
  },
  {
    index: "03",
    name: "Execution",
    description:
      "The virtual machine removes trust in the operator of the code. Deterministic, replicated execution means a program runs identically everywhere, so users can verify what happened instead of trusting a server's word for it.",
  },
  {
    index: "04",
    name: "Data",
    description:
      "Content-addressed storage removes trust in the custodian of your files. Data is located and verified by its own hash, so integrity is provable at the protocol layer rather than guaranteed by a storage provider's promise.",
  },
  {
    index: "05",
    name: "Interoperability",
    description:
      "Open protocols remove the trust required to move value and data between silos. Standardized interfaces let otherwise isolated networks compose into one surface without a central broker mediating every exchange.",
  },
  {
    index: "06",
    name: "Application / AI",
    description:
      "The application layer removes trust in the black box. Autonomous agents and models run as auditable, tamper-proof canisters, so the logic that acts on your behalf is transparent and accountable rather than opaque.",
  },
];

export function TrustlessStack() {
  return (
    <Section id="stack" eyebrow="Trustless Stack" title="Trustless Stack">
      <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2 lg:gap-20">
        <div className="max-w-xl">
          <p className="text-lg leading-relaxed text-muted-foreground md:text-xl">
            Every layer of the stack is engineered to remove a specific trust
            assumption. Instead of relying on a platform to behave, each
            component makes its guarantees verifiable — so the system holds
            together on proof, not on promises.
          </p>
        </div>

        <div
          className="relative mx-auto w-full max-w-md"
          aria-label="Trustless stack layers"
        >
          {STACK_LAYERS.map((layer, i) => {
            const depth = STACK_LAYERS.length - 1 - i;
            return (
              <article
                key={layer.index}
                data-ocid={`stack.layer.${layer.index}`}
                className="hairline absolute inset-x-0 bg-card p-6 md:p-7"
                style={{
                  top: `${i * 56}px`,
                  zIndex: depth,
                }}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-lg font-bold uppercase tracking-tight text-foreground">
                    {layer.name}
                  </h3>
                  <span className="label-micro text-muted-foreground">
                    {layer.index}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {layer.description}
                </p>
              </article>
            );
          })}
          <div className="h-[360px]" aria-hidden="true" />
        </div>
      </div>
    </Section>
  );
}
