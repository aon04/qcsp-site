import { Card } from '@/components/common/Card';
import { Container } from '@/components/common/Container';

export function MissionVisionSection() {
  return (
    <section className="section section--alt">
      <Container>
        <div className="split-panel">
          <Card className="split-panel__card">
            <p className="split-panel__eyebrow">Mission</p>
            <h2>Advance quantum literacy and community participation in the Philippines.</h2>
            <p>
              Create meaningful opportunities for learning, collaboration, and public engagement
              around quantum computing and adjacent technologies.
            </p>
          </Card>

          <Card className="split-panel__card">
            <p className="split-panel__eyebrow">Vision</p>
            <h2>A connected Philippine ecosystem prepared for the quantum future.</h2>
            <p>
              Foster a strong, inclusive, and credible community that helps the country engage with
              emerging quantum research, talent development, and innovation.
            </p>
          </Card>
        </div>
      </Container>
    </section>
  );
}
