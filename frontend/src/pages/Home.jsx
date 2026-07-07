import PageWrapper from '../components/layout/PageWrapper';
import HeroSection from '../components/sections/HeroSection';
import CharacterSelection from '../components/sections/CharacterSelection';
import JourneyMap from '../components/sections/JourneyMap';
import PreviousJourneys from '../components/sections/PreviousJourneys';
import QuickAccess from '../components/sections/QuickAccess';

/**
 * Home – Main landing page assembling all homepage sections
 * in a storytelling order: Hero → Companions → Journeys → Map → Quick Access.
 */
export default function Home() {
  return (
    <PageWrapper className="pt-0">
      <HeroSection />
      <CharacterSelection />
      <PreviousJourneys />
      <JourneyMap />
      <QuickAccess />
    </PageWrapper>
  );
}
