import { Card } from '@/components/common/Card';
import { Container } from '@/components/common/Container';
import { SectionHeading } from '@/components/common/SectionHeading';
import { PageIntro } from '@/components/sections/PageIntro';
import { programs } from '@/data/programs';
import { setDocumentMetadata } from '@/lib/seo';
import { useEffect } from 'react';

export function ProgramsPage() {
  useEffect(() => {
    setDocumentMetadata(
      'Programs | Quantum Computing Society of the Philippines',
      'Explore QCSP programs in education, outreach, community-building, and research-oriented learning.',
    );
  }, []);

  return (
    <>
      <PageIntro
        eyebrow="Programs"
        title="Structured initiatives that create practical value for the community."
        description="Programs are presented as focused, scalable, and contributor-friendly so the organization can grow without losing clarity."
      />

      <section className="section">
        <Container>
          <SectionHeading
            eyebrow="Initiatives"
            title="Designed for education, access, and long-term ecosystem growth."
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
    </>
  );
}
