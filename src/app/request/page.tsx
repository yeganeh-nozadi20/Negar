import React from 'react';
import { Metadata } from 'next';
import { RequestPageClient } from '@/components/service-request/RequestPageClient';

export const metadata: Metadata = {
  title: 'ثبت درخواست خدمات نگارش یار | ارتباط با کارشناسان نگارش و عریضه‌نویسی',
  description:
    'اگر برای نگارش نامه اداری، تنظیم دادخواست، لایحه، شکواییه، اظهارنامه، تفسیر اسناد و آرای قضایی، ثبت‌نام در سامانه‌های دولتی یا هر خدمت آنلاین دیگری نیاز به کمک دارید، کافی است با کارشناسان نگارش یار ارتباط برقرار کنید.',
  keywords: [
    'ثبت درخواست نگارش یار',
    'تنظیم دادخواست آنلاین',
    'عریضه نویسی آنلاین',
    'تنظیم لایحه دفاعیه',
    'شکواییه آنلاین',
    'ارتباط با وکیل نگارش یار',
    'واتساپ نگارش یار',
    'تلگرام نگارش یار',
    'ایتا نگارش یار',
  ],
  alternates: {
    canonical: 'https://www.negaresh-yar.ir/request',
  },
  openGraph: {
    title: 'ثبت درخواست خدمات نگارش یار | پشتیبانی و تنظیم اوراق قضایی',
    description:
      'شرح درخواست و مدارک خود را بفرستید تا کارشناسان نگارش یار بهترین راهکار حقوقی و اداری را ارائه کنند.',
    type: 'website',
    url: 'https://www.negaresh-yar.ir/request',
    siteName: 'نگارش یار',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ثبت درخواست خدمات نگارش یار',
    description:
      'ارتباط مستقیم با کارشناسان نگارش یار در واتساپ، تلگرام، ایتا، روبیکا، بله و سروش پلاس.',
  },
};

const REQUESTABLE_SERVICES: Record<string, { slug: string; title: string; description: string }> = {
  'impounded-assets-auction-delivery': {
    slug: 'impounded-assets-auction-delivery',
    title: 'پیگیری امور اداری و تحویل اموال برنده شده در مزایده اموال تملیکی',
    description: 'برای بررسی اولیه، آگهی و شناسه مزایده، اعلام برنده شدن، نوع مال، شهر و محل انبار و وضعیت پرداخت را آماده کنید.',
  },
  'insolvency-petition': {
    slug: 'insolvency-petition',
    title: 'بررسی و انتخاب مسیر مناسب اعسار',
    description: 'مرحله پرونده را مشخص کنید: اعسار از هزینه دادرسی پیش از پرداخت هزینه یا اعسار از محکوم به مدنی پس از صدور حکم و ابلاغ اجراییه. تصویر ابلاغیه و مدارک مرتبط را برای بررسی اولیه آماده کنید.',
  },
  'insolvency-court-fee': {
    slug: 'insolvency-court-fee',
    title: 'تنظیم اختصاصی دادخواست اعسار از هزینه دادرسی',
    description: 'مرحله رسیدگی، مبلغ و مبنای هزینه دادرسی، دادخواست یا اخطار رفع نقص و مدارک مالی مرتبط را ارسال کنید تا متن متناسب با وضعیت پرونده بررسی و تنظیم شود.',
  },
  'insolvency-from-judgment': {
    slug: 'insolvency-from-judgment',
    title: 'تنظیم اختصاصی دادخواست اعسار از محکوم به مدنی و تقسیط',
    description: 'دادنامه، اجراییه، صورت کامل اموال، اطلاعات درآمد و هزینه های ضروری و مدارک مربوط به وضعیت مالی را برای بررسی و تنظیم متن متناسب با پرونده آماده کنید.',
  },
  'legal-brief': {
    slug: 'legal-brief',
    title: 'تنظیم لایحه یا درخواست قضایی',
    description: 'نوع درخواست، مرجع رسیدگی، مرحله پرونده و ابلاغیه یا رای مرتبط را ارسال کنید. برای تقسیط جزای نقدی، تقاضای کیفری ماده ۵۲۹ از دادخواست مدنی اعسار تفکیک می شود.',
  },
};

export default async function RequestPage({
  searchParams,
}: {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = (await searchParams) ?? {};
  const selectedService = typeof params.service === 'string' ? REQUESTABLE_SERVICES[params.service] : undefined;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    name: 'نگارش یار - ثبت درخواست خدمات آنلاین',
    description:
      'تنظیم تخصصی دادخواست، لایحه، شکواییه، اظهارنامه، نامه‌های اداری و خدمات آنلاین.',
    url: 'https://www.negaresh-yar.ir/request',
    telephone: '+989915147789',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'مشهد',
      addressRegion: 'خراسان رضوی',
      addressCountry: 'IR',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '36.2972',
      longitude: '59.6067',
    },
    areaServed: 'IR',
    serviceType: [
      'تنظیم دادخواست',
      'تنظیم لایحه',
      'عریضه‌نویسی اداری',
      'تفسیر رای دادگاه با هوش مصنوعی',
    ],
  };

  return (
    <div className="min-h-screen bg-[#070B15] text-white flex flex-col selection:bg-[#E5C158] selection:text-[#070B15]">
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Main Content */}
      <main className="flex-1 pb-16">
        <RequestPageClient selectedService={selectedService} />
      </main>
    </div>
  );
}
