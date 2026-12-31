import React from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { SampleLandingPageTemplate } from '@/components/samples/SampleLandingPageTemplate';
import {
  getSampleBySlug,
  getPublishedSamples,
} from '@/lib/stores/samples-store';

interface SamplePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const samples = getPublishedSamples();
  return samples.map((s) => ({
    slug: s.slug,
  }));
}

export async function generateMetadata({
  params,
}: SamplePageProps): Promise<Metadata> {
  const { slug } = await params;
  const sample = getSampleBySlug(slug);

  if (!sample || sample.status === 'draft') {
    return {
      title: 'نمونه سند یافت نشد | نگارش یار',
      description: 'نمونه سند حقوقی یا اداری موردنظر یافت نشد.',
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const rawTitle = (sample.title || sample.h1Title || 'نمونه سند').trim();
  const isSamplePrefixed = rawTitle.startsWith('نمونه') || rawTitle.includes('نمونه');
  const titleDisplay = isSamplePrefixed ? rawTitle : `نمونه ${rawTitle}`;
  const rawSeoTitle = (
    sample.metaTitle || `${titleDisplay} رایگان [دانلود فایل PDF و Word]`
  ).trim();
  const cleanSeoTitle = rawSeoTitle.replace(/(?:\s*[-|]\s*نگارش یار\s*)+$/g, '').trim();
  const fullSeoTitle = `${cleanSeoTitle} | نگارش یار`;

  // Persuasive high-CTR meta description with explicit CTA & free value hook
  let description = (sample.metaDescription || '').trim();
  if (!description) {
    const baseDesc = (sample.shortDescription || sample.heroSubtitle || '').trim();
    const descSubject = isSamplePrefixed ? rawTitle : `نمونه متن ${rawTitle}`;
    if (baseDesc && baseDesc.length >= 25 && baseDesc.length <= 95) {
      description = `دانلود رایگان فایل PDF و Word ${descSubject}؛ ${baseDesc.replace(/\.$/, '')} + استناد به مواد قانونی در نگارش یار.`;
    } else {
      description = `دانلود رایگان فایل PDF و Word و کپی ${descSubject} با فرمت رسمی دادگستری، استناد به مواد قانونی و راهنمای گام به گام در نگارش یار.`;
    }
  }

  const canonicalUrl = `https://www.negaresh-yar.ir/samples/${sample.slug}`;
  const featuredImage =
    slug === 'complaint'
      ? {
          url: 'https://www.negaresh-yar.ir/images/complaint-final.webp',
          width: 1000,
          height: 563,
          alt: 'تصویر شاخص نمونه شکواییه کیفری؛ فرم خام شکایت، قلم و اسناد حقوقی روی میز کار',
          type: 'image/webp',
        }
      : slug === 'legal-brief'
      ? {
          url: 'https://www.negaresh-yar.ir/images/legal-brief-sample-featured.webp',
          width: 1280,
          height: 720,
          alt: 'تصویر شاخص نمونه لایحه دفاعیه حقوقی؛ پرونده قضایی، متن لایحه و قلم روی میز کار',
          type: 'image/webp',
        }
      : slug === 'auction-cancellation-objection'
      ? {
          url: 'https://www.negaresh-yar.ir/images/auction-cancellation-objection.webp',
          width: 1600,
          height: 900,
          alt: 'تصویر شاخص ابطال مزایده اجرای احکام با چکش حراج، اسناد حقوقی، کلید ملک و شماره تماس ۰۹۹۱۵۱۴۷۷۸۹',
          type: 'image/webp',
        }
      : slug === 'auction-deposit-refund-request'
      ? {
          url: 'https://www.negaresh-yar.ir/images/auction-deposit-refund-sample.webp',
          width: 1600,
          height: 900,
          alt: 'تصویر شاخص درخواست استرداد سپرده مزایده با چکش حراج، سند حقوقی، رسید بانکی و شماره تماس نگارش یار',
          type: 'image/webp',
        }
      : slug === 'auction-deed-transfer-request'
      ? {
          url: 'https://www.negaresh-yar.ir/images/auction-deed-transfer-request.webp',
          width: 1600,
          height: 900,
          alt: 'اسناد انتقال سند رسمی ملک مزایده ای، پرونده حقوقی و کلید ملک در کنار ماکت ساختمان',
          type: 'image/webp',
        }
      : slug === 'leader-office-letter'
      ? { url: 'https://www.negaresh-yar.ir/images/leader-office-letter-hero.webp', width: 1200, height: 675, alt: 'تصویر شاخص نمونه نامه به رهبری؛ برگه نامه رسمی، خودنویس و پاکت روی میز کار', type: 'image/webp' }
      : slug === 'legal-notice'
      ? { url: 'https://www.negaresh-yar.ir/images/legal-notice-featured.webp', width: 512, height: 288, alt: 'تصویر شاخص نمونه اظهارنامه ماده ۱۵۶؛ فرم اظهارنامه، اسناد حقوقی و قلم روی میز کار', type: 'image/webp' }
      : slug === 'insolvency'
      ? { url: 'https://www.negaresh-yar.ir/images/insolvency-petition-featured.webp', width: 1440, height: 810, alt: 'تصویر شاخص نمونه دادخواست اعسار از پرداخت محکوم به؛ فرم دادخواست، صورت اموال و ماشین حساب روی میز کار حقوقی', type: 'image/webp' }
      : slug === 'eviction-nonpayment-rent'
      ? {
          url: 'https://www.negaresh-yar.ir/images/eviction-nonpayment-rent-hero.webp',
          width: 1280,
          height: 720,
          alt: 'تصویر شاخص تخلیه ملک به علت عدم پرداخت اجاره بها؛ موجر در حال بررسی قرارداد اجاره و اجور معوقه',
          type: 'image/webp',
        }
      : slug === 'rent-deposit-claim'
      ? { url: 'https://www.negaresh-yar.ir/images/rent-deposit-claim.webp', width: 1280, height: 720, alt: 'تصویر شاخص دادخواست استرداد ودیعه اجاره از موجر؛ قرارداد اجاره، فرم دادخواست، قلم و کلید خانه', type: 'image/webp' }
      : null;

  return {
    title: {
      absolute: fullSeoTitle,
    },
    description,
    keywords: [
      rawTitle,
      `دانلود رایگان ${rawTitle}`,
      `دانلود فایل ورد ${rawTitle}`,
      `دانلود فایل word ${rawTitle}`,
      `دانلود pdf ${rawTitle}`,
      `دانلود فرم خام ${rawTitle}`,
      `نمونه متن ${rawTitle}`,
      `کپی متن ${rawTitle}`,
      sample.category || sample.categoryName || 'اسناد حقوقی و اداری',
      'مشاوره تنظیم لایحه و دادخواست',
      'نگارش یار',
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullSeoTitle,
      description,
      url: canonicalUrl,
      siteName: 'نگارش یار',
      locale: 'fa_IR',
      type: 'article',
      publishedTime: sample.publishedAt,
      modifiedTime: sample.updatedAt,
      authors: [sample.author?.name || 'تیم حقوقی نگارش یار'],
      images: [
        featuredImage || {
          url: 'https://www.negaresh-yar.ir/og-image.png',
          width: 1200,
          height: 630,
          alt: 'نگارش یار',
          type: 'image/png',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullSeoTitle,
      description,
      images: featuredImage
        ? [{ url: featuredImage.url, alt: featuredImage.alt }]
        : ['https://www.negaresh-yar.ir/og-image.png'],
    },
  };
}

export default async function DynamicSamplePage({ params }: SamplePageProps) {
  const { slug } = await params;
  const sample = getSampleBySlug(slug);

  if (!sample || sample.status === 'draft') {
    notFound();
  }

  const title = sample.title || sample.h1Title || 'نمونه سند';
  const description = sample.shortDescription || sample.heroSubtitle || '';

  const normalizeCategory = (value?: string) =>
    (value || '').replace(/\u200c/g, '').replace(/\s+/g, ' ').trim();

  const contractCategories = new Set([
    'قراردادها و توافقنامهها',
    'قراردادها و توافق نامه ها',
  ]);

  const bailCategories = new Set([
    'وثیقه و قرارهای تامین',
    'وثیقه و قرارهای تأمین',
    'قرارهای تامین کیفری و بازداشت',
    'قرارهای تأمین کیفری و بازداشت',
  ]);

  const administrativeCategories = new Set([
    'نامه ها و عریضه های اداری',
    'نامهها و عریضههای اداری',
    'نامه ها و عریضه های اداری',
    'نمونه نامه های اداری و عریضه ها',
    'نمونه نامههای اداری و عریضهها',
    'نمونه نامه های اداری و عریضه ها',
    'نمونه نامه ها و عریضه های اداری',
    'نمونه نامهها و عریضههای اداری',
    'نمونه نامه ها و عریضه های اداری',
    'نمونه نامه ها و لوایح اداری و مالیاتی',
    'نمونه نامهها و لوایح اداری و مالیاتی',
    'نمونه نامه ها و لوایح اداری و مالیاتی',
    'نامه ها و درخواست های اداری',
    'نامهها و درخواستهای اداری',
    'نامه ها و درخواست های اداری',
    'نامه ها و مکاتبات اداری و بانکی',
    'نامهها و مکاتبات اداری و بانکی',
    'نامه ها و مکاتبات اداری و بانکی',
    'نامه ها و مکاتبات اداری و شهرداری',
    'نامهها و مکاتبات اداری و شهرداری',
    'نامه ها و مکاتبات اداری و شهرداری',
    'نامه ها و مکاتبات اداری و ثبت احوال',
    'نامهها و مکاتبات اداری و ثبت احوال',
    'نامه ها و مکاتبات اداری و ثبت احوال',
    'نامه ها و مکاتبات اداری و اداره کار',
    'نامهها و مکاتبات اداری و اداره کار',
    'نامه ها و مکاتبات اداری و اداره کار',
    'نامه ها و مکاتبات اداری و تامین اجتماعی',
    'نامهها و مکاتبات اداری و تامین اجتماعی',
    'نامه ها و مکاتبات اداری و تامین اجتماعی',
    'نامه ها و مکاتبات اداری و تعزیراتی',
    'نامهها و مکاتبات اداری و تعزیراتی',
    'نامه ها و مکاتبات اداری و تعزیراتی',
    'نامه ها و مکاتبات اداری و انتظامی',
    'نامهها و مکاتبات اداری و انتظامی',
    'نامه ها و مکاتبات اداری و انتظامی',
    'نامه ها و مکاتبات اداری و حمایتی',
    'نامهها و مکاتبات اداری و حمایتی',
    'نامه ها و مکاتبات اداری و حمایتی',
    'نامه ها و مکاتبات اداری و آموزشی',
    'نامهها و مکاتبات اداری و آموزشی',
    'نامه ها و مکاتبات اداری و آموزشی',
    'نامه ها و مکاتبات اداری و دانشگاهی',
    'نامهها و مکاتبات اداری و دانشگاهی',
    'نامه ها و مکاتبات اداری و دانشگاهی',
    'نامه ها و مکاتبات اداری و ثبتی',
    'نامهها و مکاتبات اداری و ثبتی',
    'نامه ها و مکاتبات اداری و ثبتی',
    'نامه ها و مکاتبات اداری و سازمان بازرسی',
    'نامهها و مکاتبات اداری و سازمان بازرسی',
    'نامه ها و مکاتبات اداری و سازمان بازرسی',
    'نمونه نامه به رئیس جمهور',
    'نمونه نامه به دفتر مقام معظم رهبری',
    'دعاوی اداری و دیوان عدالت',
  ]);

  const normalizedCategory = normalizeCategory(sample.category || sample.categoryName);

  const canonicalUrl = `https://www.negaresh-yar.ir/samples/${sample.slug}`;
  const featuredImage =
    slug === 'legal-brief'
      ? {
          url: 'https://www.negaresh-yar.ir/images/legal-brief-sample-featured.webp',
          width: 1280,
          height: 720,
          alt: 'تصویر شاخص نمونه لایحه دفاعیه حقوقی؛ پرونده قضایی، متن لایحه و قلم روی میز کار',
          type: 'image/webp',
        }
      : slug === 'auction-cancellation-objection'
      ? {
          url: 'https://www.negaresh-yar.ir/images/auction-cancellation-objection.webp',
          width: 1600,
          height: 900,
          alt: 'تصویر شاخص ابطال مزایده اجرای احکام با چکش حراج، اسناد حقوقی، کلید ملک و شماره تماس ۰۹۹۱۵۱۴۷۷۸۹',
        }
      : slug === 'auction-deposit-refund-request'
      ? {
          url: 'https://www.negaresh-yar.ir/images/auction-deposit-refund-sample.webp',
          width: 1600,
          height: 900,
          alt: 'تصویر شاخص درخواست استرداد سپرده مزایده با چکش حراج، سند حقوقی، رسید بانکی و شماره تماس نگارش یار',
        }
      : slug === 'auction-deed-transfer-request'
      ? {
          url: 'https://www.negaresh-yar.ir/images/auction-deed-transfer-request.webp',
          width: 1600,
          height: 900,
          alt: 'اسناد انتقال سند رسمی ملک مزایده ای، پرونده حقوقی و کلید ملک در کنار ماکت ساختمان',
        }
      : slug === 'leader-office-letter'
      ? { url: 'https://www.negaresh-yar.ir/images/leader-office-letter-hero.webp', width: 1200, height: 675, alt: 'تصویر شاخص نمونه نامه به رهبری؛ برگه نامه رسمی، خودنویس و پاکت روی میز کار' }
      : slug === 'legal-notice'
      ? { url: 'https://www.negaresh-yar.ir/images/legal-notice-featured.webp', width: 512, height: 288, alt: 'تصویر شاخص نمونه اظهارنامه ماده ۱۵۶؛ فرم اظهارنامه، اسناد حقوقی و قلم روی میز کار' }
      : slug === 'eviction-nonpayment-rent'
      ? {
          url: 'https://www.negaresh-yar.ir/images/eviction-nonpayment-rent-hero.webp',
          width: 1280,
          height: 720,
          alt: 'تصویر شاخص تخلیه ملک به علت عدم پرداخت اجاره بها؛ موجر در حال بررسی قرارداد اجاره و اجور معوقه',
        }
      : slug === 'rent-deposit-claim'
      ? { url: 'https://www.negaresh-yar.ir/images/rent-deposit-claim.webp', width: 1280, height: 720, alt: 'تصویر شاخص دادخواست استرداد ودیعه اجاره از موجر؛ قرارداد اجاره، فرم دادخواست، قلم و کلید خانه' }
      : null;

  const faqItems =
    sample.faq && sample.faq.length > 0
      ? sample.faq.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.answer,
          },
        }))
      : sample.faqs
      ? sample.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.a,
          },
        }))
      : [];

  const graphEntities: Record<string, unknown>[] = [
    {
      '@type': 'Organization',
      '@id': 'https://www.negaresh-yar.ir/#organization',
      name: 'نگارش یار',
      url: 'https://www.negaresh-yar.ir',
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
      logo: {
        '@type': 'ImageObject',
        '@id': 'https://www.negaresh-yar.ir/#logo',
        url: 'https://www.negaresh-yar.ir/logo.png',
        width: 1024,
        height: 1024,
      },
    },
    {
      '@type': 'WebSite',
      '@id': 'https://www.negaresh-yar.ir/#website',
      url: 'https://www.negaresh-yar.ir',
      name: 'نگارش یار',
      publisher: {
        '@id': 'https://www.negaresh-yar.ir/#organization',
      },
    },
    {
      '@type': 'WebPage',
      '@id': canonicalUrl,
      url: canonicalUrl,
      name: title,
      isPartOf: {
        '@id': 'https://www.negaresh-yar.ir/#website',
      },
      breadcrumb: {
        '@id': `${canonicalUrl}#breadcrumb`,
      },
      ...(featuredImage
        ? { primaryImageOfPage: { '@id': `${canonicalUrl}#primaryimage` } }
        : {}),
    },
    ...(featuredImage
      ? [{
          '@type': 'ImageObject',
          '@id': `${canonicalUrl}#primaryimage`,
          url: featuredImage.url,
          contentUrl: featuredImage.url,
          caption: slug === 'legal-brief' ? 'تصویر مفهومی میز کار حقوقی و اسناد مرتبط با تنظیم لایحه دفاعیه.' : slug === 'leader-office-letter' ? 'نمای مفهومی آماده سازی یک نامه رسمی؛ متن نهایی باید با موضوع و مستندات واقعی نویسنده تکمیل شود.' : featuredImage.alt,
          width: featuredImage.width,
          height: featuredImage.height,
          representativeOfPage: true,
          inLanguage: 'fa-IR',
        }]
      : []),
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'صفحه اصلی',
          item: 'https://www.negaresh-yar.ir',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'بانک نمونه اسناد',
          item: 'https://www.negaresh-yar.ir/samples',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: bailCategories.has(normalizedCategory)
            ? 'نمونه های وثیقه'
            : sample.category || sample.categoryName || 'درخواست های قضایی',
          item: contractCategories.has(normalizedCategory)
            ? 'https://www.negaresh-yar.ir/samples/contracts'
            : bailCategories.has(normalizedCategory)
            ? 'https://www.negaresh-yar.ir/samples/bail'
            : normalizedCategory && administrativeCategories.has(normalizedCategory)
            ? 'https://www.negaresh-yar.ir/samples/administrative-letters'
            : 'https://www.negaresh-yar.ir/samples',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: title,
          item: canonicalUrl,
        },
      ],
    },
    {
      '@type': 'Article',
      '@id': `${canonicalUrl}#article`,
      headline: title,
      description: description,
      image: featuredImage
        ? { '@id': `${canonicalUrl}#primaryimage` }
        : {
            '@type': 'ImageObject',
            url: 'https://www.negaresh-yar.ir/og-image.png',
            width: 1200,
            height: 630,
          },
      url: canonicalUrl,
      datePublished: sample.publishedAt || '2026-01-15T08:00:00.000Z',
      dateModified: sample.updatedAt || '2026-08-16T12:00:00.000Z',
      author: {
        '@type': 'Organization',
        name: sample.author?.name || 'تیم حقوقی نگارش یار',
        url: 'https://www.negaresh-yar.ir',
      },
      publisher: {
        '@id': 'https://www.negaresh-yar.ir/#organization',
      },
      inLanguage: 'fa-IR',
      mainEntityOfPage: {
        '@id': canonicalUrl,
      },
    },
    {
      '@type': 'DigitalDocument',
      '@id': `${canonicalUrl}#document`,
      name: sample.slug === 'legal-notice'
        ? 'الگوی قابل ویرایش نمونه اظهارنامه ماده ۱۵۶'
        : sample.slug === 'insolvency-appeal-court-fee-form'
        ? 'نمونه دادخواست و فرم قابل ویرایش ' + title
        : 'متن و فرم رسمی ' + title,
      description: sample.slug === 'legal-notice'
        ? 'الگوی آموزشی و قابل ویرایش اظهارنامه ماده ۱۵۶؛ فایل Word و متن خام قابل دریافت است و نسخه PDF از طریق چاپ یا ذخیره در مرورگر تهیه می‌شود.'
        : sample.slug === 'insolvency-appeal-court-fee-form'
        ? 'الگوی آموزشی و قابل ویرایش ' + title + '؛ فایل Word و امکان چاپ یا ذخیره PDF از مرورگر.'
        : 'متن رسمی و فرم قابل ویرایش ' + title + ' همراه با امکان دریافت فایل اداری Word و نسخه چاپی استاندارد',
      encodingFormat: ['application/msword', 'text/plain'],
      url: canonicalUrl,
      hasPart: [
        {
          '@type': 'MediaObject',
          name: `دریافت فایل سند ورد ${title}`,
          encodingFormat: 'application/msword',
          contentUrl: `https://www.negaresh-yar.ir/api/samples/download?slug=${sample.slug}&format=doc`,
        },
        {
          '@type': 'MediaObject',
          name: `دریافت فایل متنی ${title}`,
          encodingFormat: 'text/plain',
          contentUrl: `https://www.negaresh-yar.ir/api/samples/download?slug=${sample.slug}&format=txt`,
        },
      ],
    },
  ];

  if (faqItems.length > 0) {
    graphEntities.push({
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      isPartOf: {
        '@id': canonicalUrl,
      },
      mainEntity: faqItems,
    });
  }

  const jsonLdGraph = {
    '@context': 'https://schema.org',
    '@graph': graphEntities,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
      />
      {slug === 'eviction-nonpayment-rent' && (
        <figure className="mx-auto mt-4 w-full max-w-6xl px-4" aria-label="تصویر شاخص تخلیه ملک به علت عدم پرداخت اجاره بها">
          <Image
            src="/images/eviction-nonpayment-rent-hero.webp"
            alt="تصویر شاخص تخلیه ملک به علت عدم پرداخت اجاره بها؛ موجر در حال بررسی قرارداد اجاره و اجور معوقه"
            title="تخلیه ملک به علت عدم پرداخت اجاره بها"
            width={1280}
            height={720}
            priority
            sizes="(max-width: 768px) 100vw, 1152px"
            className="h-auto w-full rounded-2xl object-cover"
          />
          <figcaption className="mt-2 text-center text-xs sm:text-sm text-slate-400">
            نمای مفهومی بررسی قرارداد اجاره، اظهارنامه و اجاره های معوق؛ مسیر حقوقی به قانون حاکم و شرایط قرارداد بستگی دارد.
          </figcaption>
        </figure>
      )}
      {slug === 'rent-deposit-claim' && (
        <figure className="mx-auto mt-4 w-full max-w-6xl px-4" aria-label="تصویر شاخص نمونه دادخواست استرداد ودیعه اجاره">
          <Image
            src="/images/rent-deposit-claim.webp"
            alt="تصویر شاخص دادخواست استرداد ودیعه اجاره از موجر؛ قرارداد اجاره، فرم دادخواست، قلم و کلید خانه"
            width={1280}
            height={720}
            priority
            sizes="(max-width: 768px) 100vw, 1152px"
            className="h-auto w-full rounded-2xl object-cover"
          />
          <figcaption className="mt-2 text-center text-xs sm:text-sm text-slate-400">
            نمای مفهومی اسناد و مدارک مرتبط با مطالبه و بازپرداخت ودیعه اجاره؛ متن دادخواست باید با قرارداد و مدارک واقعی تکمیل شود.
          </figcaption>
        </figure>
      )}
      {slug === 'auction-cancellation-objection' && (
        <figure className="mx-auto mt-4 w-full max-w-6xl px-4">
          <Image
            src="/images/auction-cancellation-objection.webp"
            alt="تصویر شاخص ابطال مزایده اجرای احکام با چکش حراج، اسناد حقوقی، کلید ملک و شماره تماس ۰۹۹۱۵۱۴۷۷۸۹"
            width={1600}
            height={900}
            priority
            sizes="(max-width: 768px) 100vw, 1152px"
            className="h-auto w-full rounded-2xl object-cover"
          />
        </figure>
      )}
      {slug === 'auction-deposit-refund-request' && (
        <figure className="mx-auto mt-4 w-full max-w-6xl px-4">
          <Image
            src="/images/auction-deposit-refund-sample.webp"
            alt="تصویر شاخص درخواست استرداد سپرده مزایده با چکش حراج، سند حقوقی، رسید بانکی و شماره تماس نگارش یار"
            width={1600}
            height={900}
            priority
            sizes="(max-width: 768px) 100vw, 1152px"
            className="h-auto w-full rounded-2xl object-cover"
          />
        </figure>
      )}
      {slug === 'auction-deed-transfer-request' && (
        <figure className="mx-auto mt-4 w-full max-w-6xl px-4">
          <Image
            src="/images/auction-deed-transfer-request.webp"
            alt="اسناد انتقال سند رسمی ملک مزایده ای، پرونده حقوقی و کلید ملک در کنار ماکت ساختمان"
            width={1600}
            height={900}
            priority
            sizes="(max-width: 768px) 100vw, 1152px"
            className="h-auto w-full rounded-2xl object-cover"
          />
        </figure>
      )}
      {slug === 'leader-office-letter' && (
        <figure className="mx-auto mt-4 w-full max-w-6xl px-4" aria-label="تصویر شاخص نمونه نامه به رهبری">
          <Image
            src="/images/leader-office-letter-hero.webp"
            alt="تصویر شاخص نمونه نامه به رهبری؛ برگه نامه رسمی، خودنویس و پاکت روی میز کار"
            width={1200}
            height={675}
            priority
            sizes="(max-width: 768px) 100vw, 1152px"
            className="h-auto w-full rounded-2xl object-cover"
          />
          <figcaption className="mt-2 text-center text-xs sm:text-sm text-slate-400">
            نمای مفهومی آماده سازی یک نامه رسمی؛ متن نهایی باید با موضوع و مستندات واقعی نویسنده تکمیل شود.
          </figcaption>
        </figure>
      )}
      {slug === 'legal-brief' && (
        <figure className="mx-auto mt-4 w-full max-w-6xl px-4" aria-label="تصویر شاخص نمونه لایحه دفاعیه حقوقی">
          <Image
            src="/images/legal-brief-sample-featured.webp"
            alt="تصویر شاخص نمونه لایحه دفاعیه حقوقی؛ پرونده قضایی، متن لایحه و قلم روی میز کار"
            width={1280}
            height={720}
            priority
            sizes="(max-width: 768px) 100vw, 1152px"
            className="h-auto w-full rounded-2xl object-cover"
          />
          <figcaption className="mt-2 text-center text-xs sm:text-sm text-slate-400">
            نمای مفهومی میز کار حقوقی و اسناد مرتبط با تنظیم لایحه دفاعیه.
          </figcaption>
        </figure>
      )}
      {slug === 'insolvency' && (
        <figure className="mx-auto mt-4 w-full max-w-6xl px-4" aria-label="تصویر شاخص نمونه دادخواست اعسار از پرداخت محکوم به">
          <Image
            src="/images/insolvency-petition-featured.webp"
            alt="تصویر شاخص نمونه دادخواست اعسار از پرداخت محکوم به؛ فرم دادخواست، صورت اموال و ماشین حساب روی میز کار حقوقی"
            width={1440}
            height={810}
            priority
            sizes="(max-width: 768px) 100vw, 1152px"
            className="h-auto w-full rounded-2xl object-cover"
          />
          <figcaption className="mt-2 text-center text-xs sm:text-sm text-slate-400">
            نمای مفهومی فرم دادخواست اعسار و صورت اموال؛ اطلاعات و مدارک باید مطابق وضعیت واقعی محکوم علیه تکمیل شوند.
          </figcaption>
        </figure>
      )}
      {slug === 'legal-notice' && (
        <figure className="mx-auto mt-4 w-full max-w-6xl px-4" aria-label="تصویر شاخص نمونه اظهارنامه ماده ۱۵۶">
          <Image
            src="/images/legal-notice-featured.webp"
            alt="تصویر شاخص نمونه اظهارنامه ماده ۱۵۶؛ فرم اظهارنامه، اسناد حقوقی و قلم روی میز کار"
            width={512}
            height={288}
            priority
            sizes="(max-width: 768px) 100vw, 1152px"
            className="h-auto w-full rounded-2xl object-cover"
          />
          <figcaption className="mt-2 text-center text-xs sm:text-sm text-slate-400">
            نمای مفهومی فرم اظهارنامه و اسناد مرتبط؛ متن نهایی باید با اطلاعات واقعی طرفین و مستندات پرونده تکمیل شود.
          </figcaption>
        </figure>
      )}
      {slug === 'complaint' && (
        <figure className="mx-auto mt-4 w-full max-w-6xl px-4" aria-label="تصویر شاخص نمونه شکواییه کیفری">
          <Image
            src="/images/complaint-final.webp"
            alt="تصویر شاخص نمونه شکواییه کیفری؛ فرم خام شکایت، قلم و اسناد حقوقی روی میز کار"
            width={1000}
            height={563}
            priority
            sizes="(max-width: 768px) 100vw, 1152px"
            className="h-auto w-full rounded-2xl object-cover"
          />
          <figcaption className="mt-2 text-center text-xs sm:text-sm text-slate-400">
            نمای مفهومی فرم خام شکواییه و اسناد مرتبط؛ متن شکایت باید با شرح واقعه و مدارک واقعی تکمیل شود.
          </figcaption>
        </figure>
      )}
      <SampleLandingPageTemplate data={sample} />
      {slug === 'leader-office-letter' && (
        <section
          aria-labelledby="leader-letter-opening-guide"
          dir="rtl"
          className="mx-auto mt-8 w-full max-w-5xl px-4 pb-8"
        >
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 sm:p-7 space-y-4">
            <h2 id="leader-letter-opening-guide" className="text-xl sm:text-2xl font-bold text-white">
              نمونه شروع نامه به رهبری؛ عبارت های مناسب برای آغاز متن
            </h2>
            <p className="text-sm leading-8 text-slate-300">
              عبارت آغازین باید رسمی و کوتاه باشد. پس از خطاب محترمانه، خودتان را معرفی کنید و موضوع درخواست را در یک جمله بنویسید؛ شرح جزئیات و مدارک را به بند بعد منتقل کنید.
            </p>
            <h3 className="text-base sm:text-lg font-bold text-white">
              شروع نامه به بیت رهبری برای درخواست شخصی
            </h3>
            <p className="text-sm leading-8 text-slate-300">
              نمونه عبارت: «محضر دفتر ارتباطات مردمی دفتر مقام معظم رهبری؛ با سلام و احترام، اینجانب [نام و نام خانوادگی] درباره [موضوع مشخص درخواست] و با هدف ارائه توضیح مستند و تقاضای بررسی، مطالب زیر را به استحضار می رسانم.»
            </p>
            <h4 className="text-sm sm:text-base font-bold text-white">
              متن آغازین نامه به رهبری برای کمک مالی
            </h4>
            <p className="text-sm leading-8 text-slate-300">
              «موضوع: درخواست بررسی وضعیت معیشتی و ارجاع به مرجع حمایتی ذی صلاح. اینجانب [نام] به دلیل [شرح کوتاه و واقعی وضعیت] و هزینه های [نوع هزینه] با محدودیت مالی روبه رو شده ام. مدارک مرتبط و سوابق مراجعه برای بررسی پیوست شده است.»
            </p>
            <h5 className="text-sm font-semibold text-slate-100">
              پس از خطاب رسمی، موضوع نامه را در یک جمله مشخص کنید
            </h5>
            <p className="text-sm leading-8 text-slate-300">
              از جمله هایی مانند «درخواست بررسی هزینه درمان» یا «تقاضای رسیدگی به وضعیت معیشتی» استفاده کنید. از عنوان های کلی مثل «درخواست مساعدت» بدون توضیح موضوع پرهیز کنید تا هدف نامه از ابتدا روشن باشد.
            </p>
            <h6 className="text-xs sm:text-sm font-semibold text-slate-200">
              در پایان، مدارک و اطلاعات تماس را فهرست کنید
            </h6>
            <p className="text-sm leading-8 text-slate-300">
              شماره تماس در دسترس، تاریخ، نام و فهرست پیوست های واقعی را درج کنید. کدهای یکبار مصرف، رمزهای بانکی و اطلاعات محرمانه غیرضروری را در متن نامه یا پیوست عمومی قرار ندهید.
            </p>
          </div>
        </section>
      )}
      {slug === 'nafaqah-claim-petition' && (
        <section
          aria-labelledby="temporary-marriage-reference-title"
          dir="rtl"
          className="mx-auto mt-8 w-full max-w-5xl px-4 pb-8"
        >
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 sm:p-6">
            <h2
              id="temporary-marriage-reference-title"
              className="text-base font-bold text-white sm:text-lg"
            >
              راهنمای تکمیلی درباره ازدواج موقت در ایران
            </h2>
            <p className="mt-2 text-sm leading-7 text-slate-300">
              برای آشنایی مخاطبان عرب زبان با شرایط قانونی عقد موقت در ایران و تفاوت برخی احکام آن با ازدواج دائم، این راهنمای آموزشی را مطالعه کنید:
            </p>
            <a
              href="https://hossein-mashhad-tourism.vercel.app/temporary-marriage-iran-legal-guide"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex font-bold text-[#E5C158] underline underline-offset-4 hover:text-white"
            >
              مطالعه راهنمای عربی ازدواج موقت در ایران
            </a>
          </div>
        </section>
      )}
    </>
  );
}
