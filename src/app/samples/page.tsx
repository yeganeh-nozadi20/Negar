import React from 'react';
import { Metadata } from 'next';
import Script from 'next/script';
import { SamplesPageClient } from '@/components/samples/SamplesPageClient';
import { getPublishedSampleListFromDatabase } from '@/lib/stores/samples-store';

export const metadata: Metadata = {
  title: 'بانک جامع نمونه دادخواست، لایحه و نامه های اداری و رسمی',
  description:
    'دانلود و کپی رایگان نمونه دادخواست های ثنا، شکواییه کیفری، لایحه دفاعیه، نامه به بیت رهبری، نامه به رئیس جمهور و نامه های رسمی اداری با راهنمای گام به گام در نگارش یار.',
  keywords: [
    'نامه به بیت رهبری',
    'نامه به رهبری',
    'نامه به رئیس جمهور',
    'نامه به ریاست جمهوری',
    'نامه به بیت رهبری برای بخشش اضافه خدمت',
    'نامه به بیت رهبری برای دوقلوها',
    'نامه به رهبر',
    'دانلود رایگان نمونه دادخواست',
    'بانک نمونه اسناد حقوقی',
    'نمونه دادخواست حقوقی ثنا',
    'نمونه شکواییه کیفری',
    'نمونه لایحه دفاعیه',
    'نمونه اظهارنامه رسمی',
    'نمونه نامه اداری',
    'نمونه دادخواست اعسار',
    'مشاوره تنظیم لایحه',
    'اوراق قضایی ثنا',
  ],
  alternates: {
    canonical: 'https://www.negaresh-yar.ir/samples',
  },
  openGraph: {
    title: 'بانک جامع نمونه دادخواست، لایحه و نامه های اداری و رسمی',
    description:
      'دانلود و کپی رایگان نمونه متن دادخواست حقوقی، شکواییه، لایحه و نامه های اداری همراه با استناد به قوانین و مشاوره تخصصی در سامانه نگارش یار.',
    type: 'website',
    url: 'https://www.negaresh-yar.ir/samples',
    siteName: 'نگارش یار',
    locale: 'fa_IR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'بانک جامع نمونه دادخواست، لایحه و نامه های اداری و رسمی',
    description: 'دانلود و کپی رایگان کامل ترین بانک نمونه دادخواست، شکواییه، لایحه و نامه های اداری در نگارش یار.',
  },
};

export const revalidate = 3600;

export default async function SamplesHubPage() {
  const samples = await getPublishedSampleListFromDatabase();
  const canonicalUrl = 'https://www.negaresh-yar.ir/samples';
  const jsonLdGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://www.negaresh-yar.ir/#organization',
        name: 'نگارش یار',
        url: 'https://www.negaresh-yar.ir',
      },
      {
        '@type': 'WebSite',
        '@id': 'https://www.negaresh-yar.ir/#website',
        url: 'https://www.negaresh-yar.ir',
        name: 'نگارش یار',
        publisher: { '@id': 'https://www.negaresh-yar.ir/#organization' },
      },
      {
        '@type': ['WebPage', 'CollectionPage'],
        '@id': canonicalUrl,
        url: canonicalUrl,
        name: 'بانک جامع نمونه اسناد حقوقی، قضایی و اداری نگارش یار',
        description: 'مجموعه نمونه اسناد حقوقی، قضایی و اداری همراه با راهنمای انتخاب و نگارش.',
        isPartOf: { '@id': 'https://www.negaresh-yar.ir/#website' },
        breadcrumb: { '@id': canonicalUrl + '#breadcrumb' },
        hasPart: samples.map((sample) => ({
          '@type': 'WebPage',
          name: sample.title,
          url: 'https://www.negaresh-yar.ir/samples/' + sample.slug,
          description: sample.description,
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': canonicalUrl + '#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'صفحه اصلی', item: 'https://www.negaresh-yar.ir' },
          { '@type': 'ListItem', position: 2, name: 'بانک نمونه اسناد حقوقی و اداری', item: canonicalUrl },
        ],
      },
    ],
  };

  return (
    <>
      <Script
        id="samples-hub-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
      />
      <SamplesPageClient samples={samples} />
    </>
  );
}
