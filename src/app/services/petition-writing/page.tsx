import React from 'react';
import { LandingPageTemplate } from '@/components/services/LandingPageTemplate';
import { PetitionWritingGuideSection } from '@/components/services/PetitionWritingGuideSection';
import {
  petitionWritingData,
  petitionWritingMetadata,
} from '@/data/services/petition-writing';

export const metadata = petitionWritingMetadata;

export default function PetitionWritingPage() {
  const data = {
    ...petitionWritingData,
    customGuideContent: <PetitionWritingGuideSection />,
  };

  return (
    <main className="min-h-screen bg-[#070B15]">
      <LandingPageTemplate data={data} />
    </main>
  );
}
