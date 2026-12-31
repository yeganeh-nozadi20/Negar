import { LandingPageTemplate } from '@/components/services/LandingPageTemplate';
import { AppealGuideSection } from '@/components/services/AppealGuideSection';
import { appealData, appealMetadata } from '@/data/services/appeal';

export const metadata = appealMetadata;

export default function AppealPage() {
  const data = {
    ...appealData,
    customGuideContent: <AppealGuideSection />,
  };

  return (
    <main className="min-h-screen bg-[#070B15]">
      <LandingPageTemplate data={data} />
    </main>
  );
}
