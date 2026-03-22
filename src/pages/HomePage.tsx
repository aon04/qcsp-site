import { AboutSection } from '@/components/sections/AboutSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { EventsSection } from '@/components/sections/EventsSection';
import { HeroSection } from '@/components/sections/HeroSection';
import { LeadershipSection } from '@/components/sections/LeadershipSection';
import { MissionVisionSection } from '@/components/sections/MissionVisionSection';
import { NewsSection } from '@/components/sections/NewsSection';
import { ProgramsSection } from '@/components/sections/ProgramsSection';
import { setDocumentMetadata } from '@/lib/seo';
import { useEffect } from 'react';

export function HomePage() {
  useEffect(() => {
    setDocumentMetadata(
      'Quantum Computing Society of the Philippines',
      'A nonprofit community advancing quantum education, research, and collaboration in the Philippines.',
    );
  }, []);

  return (
    <>
      <HeroSection />
      <AboutSection />
      <MissionVisionSection />
      <ProgramsSection />
      <EventsSection />
      <LeadershipSection />
      <NewsSection />
      <ContactSection />
    </>
  );
}
