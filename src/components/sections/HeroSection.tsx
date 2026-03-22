import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { StatList } from '@/components/common/StatList';
import { siteContent } from '@/content/siteContent';
import { stats } from '@/data/stats';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function HeroSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="hero">
      <Container>
        <div className="hero__grid">
          <div className="hero__content">
            <p className="hero__eyebrow">{siteContent.hero.eyebrow}</p>
            <h1>{siteContent.hero.title}</h1>
            <p className="hero__description">{siteContent.hero.description}</p>

            <div className="hero__actions">
              <Button as="a" href="/programs" variant="primary">
                Explore programs
              </Button>
              <Button as="a" href="mailto:hello@qcsp.ph" variant="secondary">
                Partner with QCSP
              </Button>
            </div>

            <StatList items={stats} />
          </div>

          <div className="hero__panel" aria-hidden="true">
            <div className="hero-grid" />
            <div className="hero-orb hero-orb--gold" />
            <div className="hero-orb hero-orb--blue" />
            <div className={reducedMotion ? 'signal' : 'signal signal--animated'} />
          </div>
        </div>
      </Container>
    </section>
  );
}
