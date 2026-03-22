import { Card } from '@/components/common/Card';
import { Container } from '@/components/common/Container';
import { SectionHeading } from '@/components/common/SectionHeading';
import { news } from '@/data/news';

export function NewsSection() {
  return (
    <section className="section section--alt">
      <Container>
        <SectionHeading
          eyebrow="News and knowledge"
          title="Keep updates visible without letting the site become template-like or blog-first."
          description="A curated content strip supports articles, announcements, and educational resources while preserving homepage clarity."
        />

        <div className="content-grid">
          {news.map((item) => (
            <Card key={item.title}>
              <p className="info-card__meta">{item.category}</p>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
