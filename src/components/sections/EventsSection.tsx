import { Card } from '@/components/common/Card';
import { Container } from '@/components/common/Container';
import { SectionHeading } from '@/components/common/SectionHeading';
import { events } from '@/data/events';

export function EventsSection() {
  return (
    <section className="section section--alt" id="events-home">
      <Container>
        <SectionHeading
          eyebrow="Events and community"
          title="Visible activity builds trust and encourages participation."
          description="The layout supports recurring events now and can later connect to a calendar system or event management tool."
        />

        <div className="content-grid">
          {events.map((event) => (
            <Card key={event.title}>
              <p className="info-card__meta">{event.meta}</p>
              <h3>{event.title}</h3>
              <p className="event-date">{event.date}</p>
              <p>{event.description}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
