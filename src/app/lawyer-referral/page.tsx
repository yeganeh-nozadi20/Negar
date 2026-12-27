import { Metadata } from 'next';
import { LawyerPillarTemplate } from '@/components/lawyers/LawyerPillarTemplate';

export const metadata: Metadata = {
  title: 'معرفی وکیل منصف | انتخاب وکیل متناسب با پرونده',
  description:
    'برای انتخاب وکیل متناسب با پرونده، اعتبار پروانه، تجربه مرتبط و شفافیت حق الوکاله را بررسی کنید. برای بررسی امکان معرفی، شهر و موضوع پرونده را اعلام کنید.',
  keywords: [
    'معرفی وکیل منصف',
    'معرفی وکیل',
    'انتخاب وکیل مناسب پرونده',
    'درخواست معرفی وکیل',
    'معیارهای انتخاب وکیل',
    'اعتبار پروانه وکالت',
    'تجربه مرتبط وکیل',
    'شفافیت حق الوکاله',
    'تفاوت معرفی وکیل با تنظیم لایحه',
  ],
  alternates: {
    canonical: 'https://www.negaresh-yar.ir/lawyer-referral',
  },
  openGraph: {
    title: 'معرفی وکیل منصف | انتخاب وکیل متناسب با پرونده',
    description:
      'برای انتخاب وکیل متناسب با پرونده، اعتبار پروانه، تجربه مرتبط و شفافیت حق الوکاله را بررسی کنید. برای بررسی امکان معرفی، شهر و موضوع پرونده را اعلام کنید.',
    url: 'https://www.negaresh-yar.ir/lawyer-referral',
    siteName: 'نگارش یار',
    locale: 'fa_IR',
    type: 'website',
    images: [
      {
        url: 'https://www.negaresh-yar.ir/images/lawyer-referral-hero.webp',
        width: 1376,
        height: 768,
        alt: 'میز کار وکیل با ترازوی عدالت و پرونده های حقوقی در دفتر حقوقی',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'معرفی وکیل منصف | انتخاب وکیل متناسب با پرونده',
    description:
      'برای انتخاب وکیل متناسب با پرونده، اعتبار پروانه، تجربه مرتبط و شفافیت حق الوکاله را بررسی کنید. برای بررسی امکان معرفی، شهر و موضوع پرونده را اعلام کنید.',
    images: [
      {
        url: 'https://www.negaresh-yar.ir/images/lawyer-referral-hero.webp',
        alt: 'میز کار وکیل با ترازوی عدالت و پرونده های حقوقی در دفتر حقوقی',
      },
    ],
  },
};

export default function LawyerReferralPillarPage() {
  return <LawyerPillarTemplate />;
}

