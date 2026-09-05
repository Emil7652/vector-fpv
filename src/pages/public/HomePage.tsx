import { Navbar, Footer } from '@/components/layout';
import {
  Hero,
  Intro,
  Directions,
  TeamSection,
  FleetSection,
  RoadmapSection,
  PartnersSection,
  FinalCTA,
} from '@/components/sections';
import { useTeam, useAircraft, usePartners, useRoadmap } from '@/hooks';

export function HomePage() {
  const { members: teamMembers } = useTeam();
  const { aircraft } = useAircraft();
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
        <RoadmapSection items={roadmapItems} />
        <PartnersSection partners={partners} />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
