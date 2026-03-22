import { Card } from '@/components/common/Card';
import { Container } from '@/components/common/Container';
import { SectionHeading } from '@/components/common/SectionHeading';
import { programs } from '@/data/programs';

export function ProgramsSection() {
  return (
    <section className="section" id="programs-home">
      <Container>
        <SectionHeading
          eyebrow="Programs"
          title="Focused initiatives that make quantum computing more accessible."
          description="Programs should communicate concrete value, not just intent. This pattern is ready for future CMS-backed content."
        />

        <div className="content-grid">
          {programs.map((program) => (
            <Card key={program.title}>
              <p className="info-card__meta">{program.tag}</p>
              <h3>{program.title}</h3>
              <p>{program.description}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
