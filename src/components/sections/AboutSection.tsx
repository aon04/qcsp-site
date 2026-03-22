import { Card } from '@/components/common/Card';
import { Container } from '@/components/common/Container';
import { SectionHeading } from '@/components/common/SectionHeading';

export function AboutSection() {
  return (
    <section className="section" id="about-home">
      <Container>
        <SectionHeading
          eyebrow="About"
          title="A nonprofit community for quantum learning, dialogue, and innovation."
          description="The site should balance approachability for newcomers with enough credibility for educators, researchers, and institutional partners."
        />

        <div className="content-grid">
          <Card>
            <p className="info-card__meta">Why QCSP matters</p>
            <h3>Community-building is foundational for an emerging field.</h3>
            <p>
              Quantum computing is still early enough that clear learning pathways, local context,
              and strong community support make a meaningful difference.
            </p>
          </Card>
          <Card>
            <p className="info-card__meta">Who it serves</p>
            <h3>Students, educators, researchers, institutions, and curious technologists.</h3>
            <p>
              QCSP creates a shared space for people who want to learn, contribute, collaborate,
              or help shape how the field grows in the Philippines.
            </p>
          </Card>
          <Card>
            <p className="info-card__meta">What it enables</p>
            <h3>Education, events, outreach, and sustained ecosystem development.</h3>
            <p>
              The organization can support workshops, public engagement, partnerships, and
              knowledge exchange without losing its nonprofit identity.
            </p>
          </Card>
        </div>
      </Container>
    </section>
  );
}
