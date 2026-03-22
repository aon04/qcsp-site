import { Card } from '@/components/common/Card';
import { Container } from '@/components/common/Container';
import { SectionHeading } from '@/components/common/SectionHeading';
import { PageIntro } from '@/components/sections/PageIntro';
import { setDocumentMetadata } from '@/lib/seo';
import { useEffect } from 'react';

export function AboutPage() {
  useEffect(() => {
    setDocumentMetadata(
      'About | Quantum Computing Society of the Philippines',
      'Learn about QCSP’s mission, vision, and role in building the quantum computing community in the Philippines.',
    );
  }, []);

  return (
    <>
      <PageIntro
        eyebrow="About QCSP"
        title="A clearer institutional story for a serious nonprofit technology community."
        description="This redesigned structure helps visitors understand what QCSP is, why it matters, and how the organization contributes to the Philippine quantum ecosystem."
      />

      <section className="section">
        <Container>
          <SectionHeading
            eyebrow="Positioning"
            title="Welcoming to newcomers, credible to practitioners."
            description="The goal is to avoid a generic blog template and instead present QCSP as a mission-driven organization with thoughtful structure and clear purpose."
          />

          <div className="content-grid">
            <Card>
              <h3>Identity</h3>
              <p>
                QCSP is framed as a nonprofit community organization focused on education,
                research-adjacent learning, and meaningful collaboration.
              </p>
            </Card>
            <Card>
              <h3>Clarity</h3>
              <p>
                The redesigned information hierarchy makes it easier to understand the
                organization before encountering individual updates or articles.
              </p>
            </Card>
            <Card>
              <h3>Trust</h3>
              <p>
                A more refined visual system, better spacing, and clearer calls to action help the
                site feel intentionally built and responsibly maintained.
              </p>
            </Card>
          </div>
        </Container>
      </section>
    </>
  );
}
