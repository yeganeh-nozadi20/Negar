'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  BookOpen,
  Clock3,
  FileText,
  Landmark,
  Scale,
  Search,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import { Container } from '@/components/ui/container';

type SampleCategory = 'هزینه دادرسی' | 'محکوم به مدنی' | 'جزای نقدی';

interface InsolvencySampleCard {
  title: string;
  description: string;
  href: string;
  category: SampleCategory;
  badge: string;
  keywords: string;
  icon: React.ElementType;
}

const samples: InsolvencySampleCard[] = [
  {
    title: 'فرم اعسار از هزینه دادرسی مرحله تجدیدنظر',
    description: 'فرم و الگوی مربوط به مرحله تجدیدنظر، همراه با توضیح بخش های دادخواست، استشهادیه و مدارک مالی. نسخه Word و روش ذخیره PDF در صفحه اختصاصی ارائه شده است.',
    href: '/samples/insolvency-appeal-court-fee-form',
    category: 'هزینه دادرسی',
    badge: 'فرم و دانلود',
    keywords: 'word pdf دانلود تجدیدنظر استشهادیه صورت اموال',
    icon: FileText,
  },
  {
    title: 'نمونه دادخواست اعسار از هزینه دادرسی ضمن دادخواست اصلی',
    description: 'برای زمانی که ادعای ناتوانی از پرداخت هزینه دادرسی از ابتدا همراه دادخواست اصلی در مرحله بدوی مطرح می شود.',
    href: '/samples/court-fee-insolvency',
    category: 'هزینه دادرسی',
    badge: 'مرحله بدوی',
    keywords: 'دادخواست اصلی مرحله نخستین هزینه تمبر',
    icon: Scale,
  },
  {
    title: 'نمونه دادخواست اعسار از هزینه دادرسی بعد از اخطار رفع نقص',
    description: 'الگوی دادخواست جداگانه پس از ثبت دادخواست اصلی و ابلاغ اخطار رفع نقص؛ مهلت درج شده در اخطار و مشخصات پرونده باید بررسی شود.',
    href: '/samples/litigation-cost-insolvency-petition',
    category: 'هزینه دادرسی',
    badge: 'دادخواست جداگانه',
    keywords: 'ماده 505 اخطار رفع نقص مهلت ابلاغ مرحله بدوی',
    icon: FileText,
  },
  {
    title: 'نمونه دادخواست اعسار از پرداخت محکوم به',
    description: 'ویژه محکومیت مالی مدنی پس از صدور حکم و ابلاغ اجراییه؛ با تاکید بر صورت کامل اموال موضوع ماده ۸ و شرایط قانونی ماده ۳.',
    href: '/samples/insolvency',
    category: 'محکوم به مدنی',
    badge: 'اعسار مدنی',
    keywords: 'تقسیط بدهی صورت اموال ماده 3 ماده 8 اجراییه',
    icon: Wallet,
  },
  {
    title: 'نمونه درخواست تقسیط جزای نقدی؛ متن لایحه و الگوی رای کیفری',
    description: 'مسیر کیفری موضوع ماده ۵۲۹ قانون آیین دادرسی کیفری. عنوان و تشریفات آن با دادخواست مدنی اعسار از محکوم به یکسان نیست.',
    href: '/samples/fine-installment-petition',
    category: 'جزای نقدی',
    badge: 'درخواست کیفری',
    keywords: 'ماده 529 جزای نقدی رای دادگاه دادستان',
    icon: Landmark,
  },
];

const categories: Array<'همه' | SampleCategory> = [
  'همه',
  'هزینه دادرسی',
  'محکوم به مدنی',
  'جزای نقدی',
];

const faqs = [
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

export function InsolvencySamplesPillarClient() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'همه' | SampleCategory>('همه');

  const filteredSamples = useMemo(() => {
    const query = searchQuery.trim().toLocaleLowerCase('fa');
    return samples.filter((sample) => {
      const matchesCategory = selectedCategory === 'همه' || sample.category === selectedCategory;
      const searchableText = `${sample.title} ${sample.description} ${sample.badge} ${sample.keywords}`.toLocaleLowerCase('fa');
      return matchesCategory && (!query || searchableText.includes(query));
    });
  }, [searchQuery, selectedCategory]);

  return (
    <main className="space-y-12 py-6 sm:py-10">
      <section className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-[#10192b] via-[#080e1a] to-[#070b15] px-5 py-10 sm:px-10 sm:py-14">
        <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />
        <Container className="relative z-10">
          <nav aria-label="مسیر صفحه" className="mb-6 text-xs text-slate-400">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/" className="hover:text-white">صفحه اصلی</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/samples" className="hover:text-white">بانک نمونه اسناد</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-blue-300">اعسار و تقسیط</li>
            </ol>
          </nav>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/10 px-3 py-1.5 text-xs font-semibold text-blue-200">
            <BookOpen className="h-4 w-4" /> راهنمای انتخاب نمونه و مسیر قانونی
          </div>
          <h1 className="mb-5 max-w-4xl text-2xl font-black leading-relaxed text-white sm:text-4xl">
            بانک نمونه های اعسار و تقسیط؛ انتخاب فرم و دادخواست متناسب با پرونده
          </h1>
          <p className="mb-8 max-w-3xl text-sm leading-8 text-slate-300 sm:text-base">
            نمونه های مربوط به اعسار از هزینه دادرسی، اعسار از محکوم به مدنی و درخواست تقسیط جزای نقدی را بر اساس مرحله پرونده و نوع تعهد پیدا کنید. این مسیرها از نظر مرجع رسیدگی و تشریفات یکسان نیستند.
          </p>
          <div className="relative max-w-2xl">
            <label htmlFor="insolvency-sample-search" className="sr-only">جستجو در نمونه های اعسار و تقسیط</label>
            <Search className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              id="insolvency-sample-search"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="جستجو؛ مثلا هزینه دادرسی، محکوم به یا جزای نقدی"
              className="w-full rounded-2xl border border-slate-700 bg-slate-950/80 py-4 pl-4 pr-12 text-sm text-white outline-none transition focus:border-blue-400"
            />
          </div>
        </Container>
      </section>

      <Container className="space-y-10">
        <section aria-labelledby="route-selection-title" className="grid gap-4 md:grid-cols-3">
          <article className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
            <FileText className="mb-3 h-6 w-6 text-blue-300" />
            <h2 id="route-selection-title" className="mb-2 text-base font-bold text-white">هزینه دادرسی</h2>
            <p className="text-sm leading-7 text-slate-400">برای ناتوانی از پرداخت هزینه طرح دعوا یا اعتراض؛ مرحله بدوی و تجدیدنظر و زمان طرح درخواست را جداگانه بررسی کنید.</p>
          </article>
          <article className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
            <Wallet className="mb-3 h-6 w-6 text-emerald-300" />
            <h2 className="mb-2 text-base font-bold text-white">محکوم به مدنی</h2>
            <p className="text-sm leading-7 text-slate-400">برای ناتوانی از پرداخت یکجای محکومیت مالی پس از صدور حکم؛ صورت کامل اموال و شرایط ماده ۳ اهمیت دارد.</p>
          </article>
          <article className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
            <Landmark className="mb-3 h-6 w-6 text-amber-300" />
            <h2 className="mb-2 text-base font-bold text-white">جزای نقدی کیفری</h2>
            <p className="text-sm leading-7 text-slate-400">تقاضای تقسیط موضوع ماده ۵۲۹ مسیر کیفری دارد و با دادخواست مدنی اعسار از محکوم به تفاوت دارد.</p>
          </article>
        </section>

        <section aria-labelledby="samples-list-title" className="space-y-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-2 text-xs font-semibold text-blue-300">نمونه ها بر اساس نوع درخواست</p>
              <h2 id="samples-list-title" className="text-xl font-black text-white sm:text-2xl">انتخاب نمونه مناسب</h2>
            </div>
            <p className="text-xs text-slate-400">{filteredSamples.length} مورد</p>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="فیلتر نوع نمونه">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={selectedCategory === category}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${selectedCategory === category ? 'bg-blue-500 text-white' : 'border border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500'}`}
              >
                {category}
              </button>
            ))}
          </div>
          {filteredSamples.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2">
              {filteredSamples.map((sample) => {
                const Icon = sample.icon;
                return (
                  <article key={sample.href} className="flex h-full flex-col rounded-2xl border border-slate-800 bg-slate-900/60 p-5 transition hover:border-blue-400/50">
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <span className="rounded-lg bg-blue-400/10 px-2.5 py-1 text-[11px] font-semibold text-blue-200">{sample.badge}</span>
                      <span className="text-[11px] text-slate-500">{sample.category}</span>
                    </div>
                    <Icon className="mb-3 h-6 w-6 text-slate-300" />
                    <h3 className="mb-3 text-base font-bold leading-7 text-white">{sample.title}</h3>
                    <p className="mb-5 flex-1 text-sm leading-7 text-slate-400">{sample.description}</p>
                    <Link href={sample.href} className="inline-flex items-center gap-2 text-sm font-bold text-blue-300 hover:text-blue-200">
                      مشاهده نمونه و توضیحات <ArrowLeft className="h-4 w-4" />
                    </Link>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-700 p-8 text-center text-sm text-slate-400">
              نمونه ای با این عبارت پیدا نشد. عبارت کوتاه تری جستجو کنید یا فیلتر را روی «همه» بگذارید.
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5 sm:p-7">
          <div className="mb-4 flex items-center gap-3">
            <ShieldCheck className="h-6 w-6 text-emerald-300" />
            <h2 className="text-lg font-bold text-white">پیش از انتخاب نمونه به این تفاوت ها توجه کنید</h2>
          </div>
          <ul className="list-disc space-y-3 pr-5 text-sm leading-7 text-slate-300 marker:text-emerald-300">
            <li>اعسار از هزینه دادرسی با اعسار از پرداخت محکوم به دو دعوای متفاوت است و نباید فرم یکی را برای دیگری به کار برد.</li>
            <li>در اعسار از محکوم به، صورت کامل اموال و اطلاعات مقرر در ماده ۸ قانون نحوه اجرای محکومیت های مالی باید با دقت تهیه شود.</li>
            <li>در تقسیط جزای نقدی، عنوان قانونی درخواست و مرجع رسیدگی تابع ماده ۵۲۹ قانون آیین دادرسی کیفری است؛ از تعمیم تشریفات مدنی خودداری کنید.</li>
            <li>شهادت نامه دو شاهد در همه پرونده ها الزام یکسان ندارد و باید با توجه به مبنای اثبات اعسار و مقررات مربوط بررسی شود.</li>
          </ul>
          <Link href="/knowledge/what-is-insolvency" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-blue-300 hover:text-blue-200">
            مطالعه راهنمای جامع اعسار و تفاوت مسیرها <ArrowLeft className="h-4 w-4" />
          </Link>
        </section>

        <section className="grid gap-4 md:grid-cols-2" aria-label="خدمات تنظیم اختصاصی مرتبط">
          <Link href="/services/insolvency-court-fee" className="group rounded-2xl border border-blue-400/20 bg-blue-400/5 p-5 transition hover:border-blue-400/50">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-semibold text-blue-300">خدمت تخصصی</span>
              <ArrowLeft className="h-4 w-4 text-blue-300 transition group-hover:-translate-x-1" />
            </div>
            <h2 className="mb-2 font-bold text-white">تنظیم اختصاصی اعسار از هزینه دادرسی</h2>
            <p className="text-sm leading-7 text-slate-400">تنظیم متن متناسب با مرحله پرونده، مبلغ هزینه و مدارک مالی ارائه شده.</p>
          </Link>
          <Link href="/services/insolvency-from-judgment" className="group rounded-2xl border border-emerald-400/20 bg-emerald-400/5 p-5 transition hover:border-emerald-400/50">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-semibold text-emerald-300">خدمت تخصصی</span>
              <ArrowLeft className="h-4 w-4 text-emerald-300 transition group-hover:-translate-x-1" />
            </div>
            <h2 className="mb-2 font-bold text-white">تنظیم اختصاصی اعسار از محکوم به مدنی</h2>
            <p className="text-sm leading-7 text-slate-400">تنظیم دادخواست و صورت اموال متناسب با دادنامه، اجراییه و وضعیت واقعی مالی.</p>
          </Link>
        </section>

        <section className="rounded-2xl border border-slate-800 p-5 sm:p-7">
          <div className="mb-3 flex items-center gap-2">
            <Clock3 className="h-5 w-5 text-amber-300" />
            <h2 className="font-bold text-white">مسیر مکمل در مرحله اجرای حکم</h2>
          </div>
          <p className="mb-3 text-sm leading-7 text-slate-400">درخواست مهلت پرداخت در اجرای احکام، موضوعی جدا از دعوای اعسار است و آثار حقوقی آن باید متناسب با پرونده بررسی شود.</p>
          <Link href="/samples/judgment-enforcement-grace-period" className="inline-flex items-center gap-2 text-sm font-bold text-blue-300 hover:text-blue-200">
            مشاهده نمونه درخواست مهلت پرداخت محکوم به <ArrowLeft className="h-4 w-4" />
          </Link>
        </section>

        <section className="space-y-4" aria-labelledby="insolvency-faq-title">
          <h2 id="insolvency-faq-title" className="text-xl font-black text-white">پرسش های متداول درباره انتخاب نمونه اعسار و تقسیط</h2>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <details key={faq.question} className="group rounded-xl border border-slate-800 bg-slate-900/50 p-4">
                <summary className="cursor-pointer list-none pr-1 text-sm font-semibold leading-7 text-white marker:hidden">{faq.question}</summary>
                <p className="mt-3 border-t border-slate-800 pt-3 text-sm leading-8 text-slate-400">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </Container>
    </main>
  );
}
