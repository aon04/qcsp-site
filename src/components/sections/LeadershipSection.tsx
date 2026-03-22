import { Card } from '@/components/common/Card';
import { Container } from '@/components/common/Container';
import { SectionHeading } from '@/components/common/SectionHeading';
import { team } from '@/data/team';

export function LeadershipSection() {
  return (
    <section className="section" id="team-home">
      <Container>
        <SectionHeading
          eyebrow="Leadership and community"
          title="People and partnerships give the organization credibility."
          description="This section is structured to scale into full bios, advisory roles, or partner profiles over time."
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
  );
}
