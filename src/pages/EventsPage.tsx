import { Card } from '@/components/common/Card';
import { Container } from '@/components/common/Container';
import { SectionHeading } from '@/components/common/SectionHeading';
import { PageIntro } from '@/components/sections/PageIntro';
import { events } from '@/data/events';
import { setDocumentMetadata } from '@/lib/seo';
import { useEffect } from 'react';

export function EventsPage() {
  useEffect(() => {
    setDocumentMetadata(
      'Events | Quantum Computing Society of the Philippines',
      'Discover QCSP events, workshops, meetups, and community-facing activities.',
    );
  }, []);

  return (
    <>
      <PageIntro
        eyebrow="Events"
        title="Community activity should feel organized, visible, and easy to join."
        description="This events page is ready for future integration with a calendar feed, RSVP workflow, or event management platform."
      />

      <section className="section">
        <Container>
          <SectionHeading
            eyebrow="Calendar-ready layout"
            title="A cleaner way to present activity without overwhelming the homepage."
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
    </>
  );
}
