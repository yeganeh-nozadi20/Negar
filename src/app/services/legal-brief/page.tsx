import React from 'react';
import { LandingPageTemplate } from '@/components/services/LandingPageTemplate';
import { LegalBriefGuideSection } from '@/components/services/LegalBriefGuideSection';
import {
  legalBriefData,
  legalBriefMetadata,
} from '@/data/services/legal-brief';

export const metadata = legalBriefMetadata;

export default function LegalBriefPage() {
  const data = {
    ...legalBriefData,
    customGuideContent: <LegalBriefGuideSection />,
  };

  return (
    <main className="min-h-screen bg-[#070B15]">
      <LandingPageTemplate data={data} />
    </main>
  );
}
