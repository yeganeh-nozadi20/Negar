import { LandingPageTemplate } from '@/components/services/LandingPageTemplate';
import { governmentAuctionsData, governmentAuctionsMetadata } from '@/data/services/government-auctions';
export const metadata = governmentAuctionsMetadata;
export default function GovernmentAuctionsPage() { return <main className="min-h-screen bg-[#070B15]"><LandingPageTemplate data={governmentAuctionsData}/></main>; }
