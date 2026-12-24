import React from 'react';
import { Metadata } from 'next';
import Script from 'next/script';
import { InsolvencySamplesPillarClient } from '@/components/samples/InsolvencySamplesPillarClient';

const canonicalUrl = 'https://www.negaresh-yar.ir/samples/insolvency-and-installments';

export const metadata: Metadata = {
  title: 'بانک نمونه های اعسار و تقسیط | انتخاب فرم و دادخواست مناسب',
  description: 'نمونه های اعسار از هزینه دادرسی، اعسار از محکوم به مدنی و درخواست تقسیط جزای نقدی را بر اساس مرحله پرونده و مسیر قانونی انتخاب کنید.',
  keywords: [
    'بانک نمونه های اعسار و تقسیط',
    'انتخاب نمونه اعسار',
    'انواع دادخواست اعسار',
    'نمونه های اعسار از هزینه دادرسی',
    'تقسیط محکوم به و جزای نقدی',
  ],
  alternates: { canonical: canonicalUrl },
  openGraph: {
    title: 'بانک نمونه های اعسار و تقسیط | نگارش یار',
    description: 'انتخاب نمونه متناسب با اعسار از هزینه دادرسی، محکوم به مدنی و تقسیط جزای نقدی.',
    type: 'website',
    url: canonicalUrl,
    siteName: 'نگارش یار',
    locale: 'fa_IR',
  },
};

export default function InsolvencySamplesPillarPage() {
  const faqItems = [
    {
      question: 'تفاوت اعسار از هزینه دادرسی و اعسار از محکوم به چیست؟',
      answer: 'اعسار از هزینه دادرسی برای ناتوانی از پرداخت هزینه طرح دعوا یا اعتراض مطرح می شود؛ اعسار از محکوم به مربوط به ناتوانی از پرداخت یکجای محکومیت مالی پس از صدور حکم و ابلاغ اجراییه است. زمان طرح، مدارک و آثار این دو مسیر متفاوت است.',
    },
    {
      question: 'آیا تقسیط جزای نقدی با دادخواست اعسار مدنی انجام می شود؟',
      answer: 'خیر. تقسیط جزای نقدی بر اساس ماده ۵۲۹ قانون آیین دادرسی کیفری با تقاضا نزد دادگاه نخستین ناظر بر اجرای حکم بررسی می شود و نباید با دعوای مدنی اعسار از محکوم به یکی دانسته شود.',
    },
    {
      question: 'آیا استفاده از نمونه های آماده، پذیرش اعسار را تضمین می کند؟',
      answer: 'خیر. نمونه ها چارچوب عمومی تنظیم سند هستند و باید با اطلاعات و مدارک واقعی پرونده تطبیق داده شوند. تشخیص اعسار یا تقسیط و تصمیم نهایی با مرجع قضایی است.',
    },
    {
      question: 'برای اعسار از هزینه دادرسی همیشه باید دو شاهد معرفی کرد؟',
      answer: 'خیر. در اعسار از هزینه دادرسی، شرایط ماده ۵۰۶ درباره شهادت نامه در فرضی مطرح است که متقاضی برای اثبات ادعای خود به شهادت شهود استناد می کند؛ الزام یکسان و بدون قید برای همه پرونده ها وجود ندارد.',
    },
  ];

  const sampleItems = [
    ['فرم اعسار از هزینه دادرسی مرحله تجدیدنظر', '/samples/insolvency-appeal-court-fee-form'],
    ['نمونه اعسار از هزینه دادرسی ضمن دادخواست اصلی', '/samples/court-fee-insolvency'],
    ['نمونه اعسار از هزینه دادرسی بعد از اخطار رفع نقص', '/samples/litigation-cost-insolvency-petition'],
    ['نمونه اعسار از پرداخت محکوم به مدنی', '/samples/insolvency'],
    ['نمونه درخواست تقسیط جزای نقدی', '/samples/fine-installment-petition'],
  ];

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
        name: 'بانک نمونه های اعسار و تقسیط',
        description: 'هاب انتخاب نمونه های اعسار از هزینه دادرسی، محکوم به مدنی و تقسیط جزای نقدی.',
        isPartOf: { '@id': 'https://www.negaresh-yar.ir/#website' },
        breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
        mainEntity: { '@id': `${canonicalUrl}#items` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'صفحه اصلی', item: 'https://www.negaresh-yar.ir' },
          { '@type': 'ListItem', position: 2, name: 'بانک نمونه اسناد', item: 'https://www.negaresh-yar.ir/samples' },
          { '@type': 'ListItem', position: 3, name: 'نمونه های اعسار و تقسیط', item: canonicalUrl },
        ],
      },
      {
        '@type': 'ItemList',
        '@id': `${canonicalUrl}#items`,
        name: 'نمونه های اعسار و تقسیط',
        itemListElement: sampleItems.map(([name, url], index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name,
          url: `https://www.negaresh-yar.ir${url}`,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonicalUrl}#faq`,
        isPartOf: { '@id': canonicalUrl },
        mainEntity: faqItems.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
    ],
  };

  return (
    <>
      <Script
        id="insolvency-samples-hub-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
      />
      <InsolvencySamplesPillarClient />
    </>
  );
}
