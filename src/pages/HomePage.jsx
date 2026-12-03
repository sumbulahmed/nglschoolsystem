import HeroSection from '../components/home/HeroSection';
import WelcomeSection from '../components/home/WelcomeSection';
import AcademicSections from '../components/home/AcademicSections';
import AcademicCharacterSection from '../components/home/AcademicCharacterSection';
import ObjectivesSection from '../components/home/ObjectivesSection';
import GalleryPreviewSection from '../components/home/GalleryPreviewSection';
import AdmissionsBanner from '../components/common/AdmissionsBanner';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <WelcomeSection />
      <AcademicSections />
      <AcademicCharacterSection />
      <ObjectivesSection />
      <GalleryPreviewSection />
      <AdmissionsBanner />
    </>
  );
}
