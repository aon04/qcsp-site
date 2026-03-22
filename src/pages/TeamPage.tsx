import { Card } from '@/components/common/Card';
import { Container } from '@/components/common/Container';
import { SectionHeading } from '@/components/common/SectionHeading';
import { PageIntro } from '@/components/sections/PageIntro';
import { team } from '@/data/team';
import { setDocumentMetadata } from '@/lib/seo';
import { useEffect } from 'react';

export function TeamPage() {
  useEffect(() => {
    setDocumentMetadata(
      'Team | Quantum Computing Society of the Philippines',
      'Meet the leadership, mentors, and contributors behind QCSP.',
    );
  }, []);

  return (
    <>
      <PageIntro
        eyebrow="Team"
        title="A structure that supports credibility now and detailed profiles later."
        description="The team section is intentionally modular so the organization can add bios, headshots, advisory roles, and partner acknowledgements over time."
      />

      <section className="section">
        <Container>
          <SectionHeading
            eyebrow="People"
            title="The organization is strengthened by leadership, educators, and collaborators."
          />
          <div className="content-grid">
            {team.map((member) => (
              <Card key={member.name}>
                <p className="info-card__meta">{member.role}</p>
                <h3>{member.name}</h3>
                <p>{member.description}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
