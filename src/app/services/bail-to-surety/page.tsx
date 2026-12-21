import React from 'react';
import { LandingPageTemplate } from '@/components/services/LandingPageTemplate';
import { BailToSuretyGuideSection } from '@/components/services/BailToSuretyGuideSection';
import {
  bailToSuretyData,
  bailToSuretyMetadata,
} from '@/data/services/bail-to-surety';

export const metadata = bailToSuretyMetadata;

export default function BailToSuretyPage() {
  const data = {
    ...bailToSuretyData,
    customGuideContent: <BailToSuretyGuideSection />,
  };



  return (
    <main className="min-h-screen bg-[#070B15]">
      <LandingPageTemplate data={data} />
    </main>
  );
}
