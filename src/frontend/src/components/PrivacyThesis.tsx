import { Section } from "@/components/Section";
import { SITE_NAME } from "@/lib/constants";

const PRINCIPLES = [
  {
    index: "01",
    title: "Privacy as a Default",
    body: "Privacy is not a feature bolted on after the fact. It is the baseline of every system I design — data is protected by default, not by exception, so users never have to opt into their own safety.",
  },
  {
    index: "02",
    title: "Self-Sovereignty",
    body: "Individuals should own their identity, their data, and the decisions made about both. The architecture returns control to the person at the center, never to a platform holding it hostage.",
  },
  {
    index: "03",
    title: "Decentralized Trust",
    body: "Trust should be distributed, not concentrated. By removing single points of failure and single points of control, systems become resilient to capture, compromise, and coercion.",
  },
  {
    index: "04",
    title: "Radical Transparency",
    body: "What a system does with data must be visible and auditable. Open protocols and verifiable behavior build confidence that the guarantees we promise are the guarantees we keep.",
  },
] as const;

export function PrivacyThesis() {
  return (
    <Section id="thesis" eyebrow="Privacy Thesis" className="pt-28 md:pt-36">
      <div className="max-w-4xl">
        <h1 className="font-display text-5xl font-bold leading-[0.95] tracking-tight text-foreground md:text-7xl lg:text-8xl">
          {SITE_NAME}
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
          Privacy is the load-bearing wall of the digital age. I design systems
          where personal data is protected by default, owned by the individual,
          and trusted through decentralization — not through promises.
        </p>
      </div>

      <div className="mt-20 grid grid-cols-1 gap-px overflow-hidden border border-border bg-border md:mt-28 md:grid-cols-2 lg:grid-cols-4">
        {PRINCIPLES.map((principle) => (
          <article
            key={principle.index}
            data-ocid={`thesis.principle.${principle.index}`}
            className="flex flex-col bg-background p-8"
          >
            <span className="label-micro text-muted-foreground">
              {principle.index}
            </span>
            <h3 className="mt-6 font-display text-xl font-bold tracking-tight text-foreground">
              {principle.title}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {principle.body}
            </p>
          </article>
        ))}
      </div>
    </Section>
  );
}
