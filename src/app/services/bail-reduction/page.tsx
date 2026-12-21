import React from 'react';
import { LandingPageTemplate } from '@/components/services/LandingPageTemplate';
import { BailReductionGuideSection } from '@/components/services/BailReductionGuideSection';
import {
  bailReductionData,
  bailReductionMetadata,
} from '@/data/services/bail-reduction';

export const metadata = bailReductionMetadata;

export default function BailReductionPage() {
  const data = {
    ...bailReductionData,
    customGuideContent: <BailReductionGuideSection />,
  };



  return (
    <main className="min-h-screen bg-[#070B15]">
      <LandingPageTemplate data={data} />
    </main>
  );
}
