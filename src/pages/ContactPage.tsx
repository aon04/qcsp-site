import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { Container } from '@/components/common/Container';
import { PageIntro } from '@/components/sections/PageIntro';
import { setDocumentMetadata } from '@/lib/seo';
import { useEffect } from 'react';

export function ContactPage() {
  useEffect(() => {
    setDocumentMetadata(
      'Contact | Quantum Computing Society of the Philippines',
      'Contact QCSP for partnerships, volunteer opportunities, events, and community collaboration.',
    );
  }, []);

  return (
    <>
      <PageIntro
        eyebrow="Contact"
        title="A direct, human-centered invitation to collaborate."
        description="For a nonprofit technology community, the strongest call to action is often thoughtful participation rather than aggressive conversion."
      />

      <section className="section">
        <Container className="content-grid content-grid--two">
          <Card>
            <h3>Email</h3>
            <p>Reach out for partnerships, event coordination, volunteer opportunities, or general inquiries.</p>
            <p className="contact-link"><a href="mailto:hello@qcsp.ph">hello@qcsp.ph</a></p>
          </Card>
          <Card>
            <h3>Next steps</h3>
            <p>
              You can replace this placeholder block with a contact form, social links, a volunteer
              application flow, or an events inquiry workflow.
            </p>
            <div className="cta-panel__actions cta-panel__actions--compact">
              <Button as="a" href="mailto:hello@qcsp.ph">Send email</Button>
              <Button as="a" href="/programs" variant="ghost">View programs</Button>
            </div>
          </Card>
        </Container>
      </section>
    </>
  );
}
