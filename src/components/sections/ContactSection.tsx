import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';

export function ContactSection() {
  return (
    <section className="section section--contact" id="contact-home">
      <Container>
        <div className="cta-panel">
          <div>
            <p className="section-heading__eyebrow">Contact</p>
            <h2>Help shape the future of quantum education and community in the Philippines.</h2>
            <p>
              QCSP can collaborate with schools, organizations, researchers, volunteers, and
              supporters who want to contribute meaningfully.
            </p>
          </div>
          <div className="cta-panel__actions">
            <Button as="a" href="mailto:hello@qcsp.ph">
              Email QCSP
            </Button>
            <Button as="a" href="/about" variant="ghost">
              Learn more
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
