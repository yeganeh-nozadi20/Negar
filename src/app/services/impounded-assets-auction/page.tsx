import { LandingPageTemplate } from '@/components/services/LandingPageTemplate';
import { impoundedAssetsAuctionData, impoundedAssetsAuctionMetadata } from '@/data/services/impounded-assets-auction';
export const metadata = impoundedAssetsAuctionMetadata;
export default function ImpoundedAssetsAuctionPage() { return <main className="min-h-screen bg-[#070B15]"><LandingPageTemplate data={impoundedAssetsAuctionData}/></main>; }
