import { portfolio } from "@/data/portfolio";
import { sectionIndex } from "@/lib/site";
import { ArchitectureExplorer } from "@/components/architecture/ArchitectureExplorer";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

export function Architecture() {
  const { architecture } = portfolio;
  if (!architecture.length) return null;

  return (
    <Section
      id="architecture"
      index={sectionIndex("architecture")}
      eyebrow="System architecture"
      title="How the pieces fit together."
      intro="Simplified, high-level views of two systems from my project work, drawn only from the components and technologies listed for each."
    >
      <Reveal>
        <ArchitectureExplorer diagrams={architecture} />
      </Reveal>
    </Section>
  );
}
