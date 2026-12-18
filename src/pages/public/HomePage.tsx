import { Navbar, Footer } from '@/components/layout';
import {
  Hero,
  Intro,
  Directions,
  TeamSection,
  FleetSection,
  EventsSection,
  RoadmapSection,
  PartnersSection,
  FinalCTA,
} from '@/components/sections';
import { useTeam, useAircraft, useEvents, usePartners, useRoadmap } from '@/hooks';

export function HomePage() {
  const { members: teamMembers } = useTeam();
  const { aircraft } = useAircraft();
  const { events } = useEvents();
  const { partners } = usePartners();
  const { items: roadmapItems } = useRoadmap();

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Intro />
        <Directions />
        <TeamSection members={teamMembers} />
        <FleetSection aircraft={aircraft} />
        <EventsSection events={events} />
        <RoadmapSection items={roadmapItems} />
        <PartnersSection partners={partners} />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
