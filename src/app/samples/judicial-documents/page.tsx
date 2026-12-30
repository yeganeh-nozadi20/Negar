import Link from 'next/link';
import { Metadata } from 'next';
import { allSamplesList } from '@/data/samples';

const canonicalUrl = 'https://www.negaresh-yar.ir/samples/judicial-documents';

export const metadata: Metadata = {
  title: 'بانک نمونه اسناد قضایی؛ دادخواست، شکواییه، لایحه و اظهارنامه | نگارش یار',
  description: 'نمونه دادخواست حقوقی، شکواییه کیفری، لایحه دفاعیه، تجدیدنظرخواهی و اظهارنامه را همراه با راهنمای کاربرد و نکات تنظیم مشاهده کنید.',
  keywords: ['نمونه اسناد قضایی', 'نمونه دادخواست', 'نمونه شکواییه', 'نمونه لایحه دفاعیه', 'نمونه اظهارنامه', 'نمونه لایحه تجدیدنظرخواهی'],
  alternates: { canonical: canonicalUrl },
  openGraph: {
    title: 'بانک نمونه اسناد قضایی؛ دادخواست، شکواییه، لایحه و اظهارنامه | نگارش یار',
    description: 'دسترسی دسته بندی شده به نمونه اسناد قضایی و راهنمای انتخاب متن متناسب با موضوع پرونده.',
    type: 'website',
    url: canonicalUrl,
    siteName: 'نگارش یار',
    locale: 'fa_IR',
  },
  twitter: { card: 'summary_large_image', title: 'بانک نمونه اسناد قضایی | نگارش یار', description: 'نمونه های کاربردی دادخواست، شکواییه، لایحه و اظهارنامه.' },
};

const coreSlugs = ['petition', 'complaint', 'legal-brief', 'legal-notice', 'appeal'];
const normalizeCategory = (value: string) => value.normalize('NFKC').replace(/[\u200c\u200f\u202a-\u202e]/g, '').replace(/[ي]/g, 'ی').replace(/[ك]/g, 'ک').replace(/\s+/g, ' ').trim();
const getTitle = (sample: (typeof allSamplesList)[number]) => sample.title?.trim() || sample.data.h1Title?.trim() || sample.data.title?.trim() || 'مشاهده نمونه سند';
const getDescription = (sample: (typeof allSamplesList)[number]) => sample.description?.trim() || sample.data.heroSubtitle?.trim() || sample.data.shortDescription?.trim() || 'مشاهده متن نمونه و نکات کاربرد آن.';

const SampleCard = ({ sample }: { sample: (typeof allSamplesList)[number] }) => (
  <article className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 flex flex-col justify-between gap-4">
    <div className="space-y-3">
      <span className="inline-flex rounded-full border border-amber-400/20 bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-300">{sample.badge || sample.data.badge || sample.category}</span>
      <h3 className="text-base sm:text-lg font-bold leading-relaxed text-white">{getTitle(sample)}</h3>
      <p className="text-sm leading-7 text-slate-300">{getDescription(sample)}</p>
    </div>
    <Link href={sample.href || `/samples/${sample.slug}`} className="inline-flex items-center gap-2 text-sm font-bold text-amber-300 hover:text-amber-200">مشاهده نمونه و راهنما ←</Link>
  </article>
);

const SampleGroup = ({ title, description, samples }: { title: string; description: string; samples: (typeof allSamplesList)[number][] }) => {
  if (!samples.length) return null;
  return <section className="space-y-5">
    <div className="space-y-2"><h2 className="text-xl sm:text-2xl font-black text-white">{title}</h2><p className="text-sm leading-7 text-slate-300">{description}</p></div>
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{samples.map((sample) => <SampleCard key={sample.slug} sample={sample} />)}</div>
  </section>;
};

export default function JudicialDocumentsPillarPage() {
  const core = coreSlugs.map((slug) => allSamplesList.find((sample) => sample.slug === slug)).filter((sample): sample is (typeof allSamplesList)[number] => Boolean(sample));
  const civil = allSamplesList.filter((sample) => normalizeCategory(sample.category) === normalizeCategory('دادخواستهای حقوقی')).slice(0, 6);
  const requests = allSamplesList.filter((sample) => normalizeCategory(sample.category) === normalizeCategory('درخواستهای قضایی')).slice(0, 6);
  const objections = allSamplesList.filter((sample) => normalizeCategory(sample.category) === normalizeCategory('اعتراض و تجدیدنظر')).slice(0, 6);
  const complaints = allSamplesList.filter((sample) => normalizeCategory(sample.category) === normalizeCategory('شکواییه و امور کیفری')).slice(0, 6);
  const structuredSamples = [...core, ...civil, ...requests, ...objections, ...complaints];
  const jsonLdGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Organization', '@id': 'https://www.negaresh-yar.ir/#organization', name: 'نگارش یار', url: 'https://www.negaresh-yar.ir' },
      { '@type': 'WebSite', '@id': 'https://www.negaresh-yar.ir/#website', url: 'https://www.negaresh-yar.ir', name: 'نگارش یار', publisher: { '@id': 'https://www.negaresh-yar.ir/#organization' } },
      { '@type': ['WebPage', 'CollectionPage'], '@id': canonicalUrl, url: canonicalUrl, name: 'بانک نمونه اسناد قضایی؛ دادخواست، شکواییه، لایحه و اظهارنامه', description: 'مجموعه دسته بندی شده نمونه اسناد قضایی برای انتخاب و مشاهده متن متناسب با موضوع پرونده.', isPartOf: { '@id': 'https://www.negaresh-yar.ir/#website' }, breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` }, mainEntity: { '@id': `${canonicalUrl}#items` } },
      { '@type': 'BreadcrumbList', '@id': `${canonicalUrl}#breadcrumb`, itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'صفحه اصلی', item: 'https://www.negaresh-yar.ir' },
        { '@type': 'ListItem', position: 2, name: 'بانک نمونه اسناد', item: 'https://www.negaresh-yar.ir/samples' },
        { '@type': 'ListItem', position: 3, name: 'بانک نمونه اسناد قضایی', item: canonicalUrl },
      ] },
      { '@type': 'ItemList', '@id': `${canonicalUrl}#items`, itemListElement: structuredSamples.map((sample, index) => ({ '@type': 'ListItem', position: index + 1, name: getTitle(sample), url: `https://www.negaresh-yar.ir${sample.href || `/samples/${sample.slug}`}` })) },
      { '@type': 'FAQPage', '@id': `${canonicalUrl}#faq`, mainEntity: [
        { '@type': 'Question', name: 'آیا نمونه های اسناد قضایی برای همه پرونده ها قابل استفاده هستند؟', acceptedAnswer: { '@type': 'Answer', text: 'خیر. نمونه ها قالب عمومی هستند و باید با موضوع، خواسته، مدارک و مرحله واقعی پرونده تطبیق داده شوند.' } },
        { '@type': 'Question', name: 'برای مطالبه طلب، دادخواست مناسب است یا شکواییه؟', acceptedAnswer: { '@type': 'Answer', text: 'اگر موضوع صرفا مطالبه یک حق یا طلب مدنی باشد، معمولا مسیر حقوقی و دادخواست مطرح است؛ اما اگر رفتار دارای وصف مجرمانه نیز ادعا می شود، بررسی جداگانه عناصر جرم و مسیر کیفری لازم است.' } },
        { '@type': 'Question', name: 'آیا اظهارنامه جای دادخواست را می گیرد؟', acceptedAnswer: { '@type': 'Answer', text: 'خیر. اظهارنامه وسیله ابلاغ رسمی مطالبه یا اظهارات در شرایط مقرر است و به خودی خود جای طرح دعوا و حکم دادگاه را نمی گیرد.' } },
      ] },
    ],
  };

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }} />
    <main className="mx-auto max-w-7xl space-y-14 px-4 py-8 sm:px-6 lg:px-8" dir="rtl">
      <nav aria-label="مسیر صفحه" className="text-xs text-slate-400"><ol className="flex flex-wrap items-center gap-2">
        <li><Link href="/" className="hover:text-amber-300">صفحه اصلی</Link></li><li aria-hidden="true">/</li>
        <li><Link href="/samples" className="hover:text-amber-300">بانک نمونه اسناد</Link></li><li aria-hidden="true">/</li><li className="text-amber-300">اسناد قضایی</li>
      </ol></nav>
      <header className="rounded-3xl border border-amber-400/20 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-6 py-12 text-center sm:px-10">
        <p className="mb-4 text-sm font-bold text-amber-300">بانک نمونه اسناد قضایی نگارش یار</p>
        <h1 className="mx-auto max-w-4xl text-2xl font-black leading-relaxed text-white sm:text-4xl">نمونه اسناد قضایی؛ دادخواست، شکواییه، لایحه دفاعیه و اظهارنامه</h1>
        <p className="mx-auto mt-5 max-w-3xl text-sm leading-8 text-slate-300 sm:text-base">نمونه های کاربردی را بر اساس نوع سند و موضوع پرونده پیدا کنید. هر نمونه برای آشنایی با ساختار و تهیه پیش نویس است و باید پیش از ثبت با مدارک و وضعیت واقعی پرونده تطبیق داده شود.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/knowledge/judicial-documents-guide" className="rounded-xl bg-amber-300 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-amber-200">راهنمای انتخاب سند قضایی</Link>
          <Link href="/samples" className="rounded-xl border border-slate-600 px-5 py-3 text-sm font-bold text-slate-100 hover:border-amber-300">مشاهده همه نمونه های بانک</Link>
        </div>
      </header>
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <article className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5"><h2 className="font-bold text-white">دادخواست حقوقی</h2><p className="mt-2 text-sm leading-7 text-slate-300">برای طرح دعوا و مطالبه حق در مسیر حقوقی؛ خواسته، طرفین و دلایل باید روشن باشند.</p><Link href="/knowledge/what-is-petition" className="mt-3 inline-block text-sm font-semibold text-amber-300">راهنمای دادخواست ←</Link></article>
        <article className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5"><h2 className="font-bold text-white">شکواییه کیفری</h2><p className="mt-2 text-sm leading-7 text-slate-300">برای اعلام شکایت از رفتار مورد ادعای مجرمانه همراه با شرح واقعه و ادله موجود.</p><Link href="/knowledge/how-to-write-complaint" className="mt-3 inline-block text-sm font-semibold text-amber-300">راهنمای شکواییه ←</Link></article>
        <article className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5"><h2 className="font-bold text-white">لایحه دفاعیه</h2><p className="mt-2 text-sm leading-7 text-slate-300">برای پاسخ به ادعاها، ارائه دفاع، ایراد یا مدرک در پرونده ای که در جریان رسیدگی است.</p><Link href="/knowledge/what-is-legal-brief" className="mt-3 inline-block text-sm font-semibold text-amber-300">راهنمای لایحه ←</Link></article>
        <article className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5"><h2 className="font-bold text-white">اظهارنامه رسمی</h2><p className="mt-2 text-sm leading-7 text-slate-300">برای ابلاغ رسمی مطالبه یا اظهارات مربوط به معاملات و تعهدات در شرایط مقرر قانونی.</p><Link href="/knowledge/what-is-legal-notice" className="mt-3 inline-block text-sm font-semibold text-amber-300">راهنمای اظهارنامه ←</Link></article>
        <article className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5"><h2 className="font-bold text-white">اعتراض به رای یا قرار</h2><p className="mt-2 text-sm leading-7 text-slate-300">انتخاب طریق اعتراض به نوع تصمیم، مرجع صادرکننده و مقررات مربوط بستگی دارد.</p><Link href="/knowledge/how-to-appeal-court-decision" className="mt-3 inline-block text-sm font-semibold text-amber-300">راهنمای اعتراض ←</Link></article>
      </section>
      <SampleGroup title="نمونه های اصلی اسناد قضایی" description="نمونه های پرکاربرد برای شروع بررسی و انتخاب متن متناسب با موضوع." samples={core} />
      <SampleGroup title="نمونه های منتخب دادخواست های حقوقی" description="چند نمونه از موضوعات حقوقی تخصصی؛ برای مشاهده سایر موارد از بانک کامل نمونه ها استفاده کنید." samples={civil} />
      <SampleGroup title="درخواست ها و لوایح قضایی" description="درخواست های مرتبط با جریان رسیدگی و ارائه توضیح یا تقاضا در پرونده." samples={requests} />
      <SampleGroup title="اعتراض و تجدیدنظرخواهی" description="نمونه های منتخب اعتراض به رای، قرار یا تصمیم قضایی؛ نوع طریق اعتراض و مهلت باید جداگانه بررسی شود." samples={objections} />
      <SampleGroup title="نمونه های منتخب شکواییه و امور کیفری" description="نمونه های مرتبط با شکایت کیفری؛ عنوان اتهامی و مرجع صالح باید با واقعه و ادله تطبیق داده شود." samples={complaints} />
      <section className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6 sm:p-8">
        <h2 className="text-xl font-black text-white">خوشه های تخصصی مرتبط</h2><p className="mt-2 text-sm leading-7 text-slate-300">برخی موضوعات، مسیر و نیت جستجوی مستقل دارند؛ برای جلوگیری از اختلاط موضوعی، در بانک های تخصصی خودشان دنبال می شوند.</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <Link href="/samples/insolvency-and-installments" className="rounded-xl border border-slate-700 p-4 text-sm font-bold text-slate-100 hover:border-amber-300">نمونه های اعسار و تقسیط</Link>
          <Link href="/samples/bail" className="rounded-xl border border-slate-700 p-4 text-sm font-bold text-slate-100 hover:border-amber-300">نمونه های وثیقه و قرارهای تامین</Link>
          <Link href="/samples/auctions" className="rounded-xl border border-slate-700 p-4 text-sm font-bold text-slate-100 hover:border-amber-300">نمونه های مزایده و اموال تملیکی</Link>
          <Link href="/samples/check-civil-claim" className="rounded-xl border border-slate-700 p-4 text-sm font-bold text-slate-100 hover:border-amber-300">نمونه دادخواست مطالبه وجه چک</Link>
          <Link href="/samples/promissory-note-claim" className="rounded-xl border border-slate-700 p-4 text-sm font-bold text-slate-100 hover:border-amber-300">نمونه دادخواست مطالبه وجه سفته</Link>
          <Link href="/samples/eviction-expired-lease" className="rounded-xl border border-slate-700 p-4 text-sm font-bold text-slate-100 hover:border-amber-300">نمونه دستور تخلیه پایان مدت اجاره</Link>
          <Link href="/samples/eviction-nonpayment-rent" className="rounded-xl border border-slate-700 p-4 text-sm font-bold text-slate-100 hover:border-amber-300">نمونه دادخواست تخلیه به علت عدم پرداخت اجاره</Link>
          <Link href="/samples/rent-deposit-claim" className="rounded-xl border border-slate-700 p-4 text-sm font-bold text-slate-100 hover:border-amber-300">نمونه دادخواست استرداد ودیعه اجاره</Link>
          <Link href="/samples/property-possession-claim" className="rounded-xl border border-slate-700 p-4 text-sm font-bold text-slate-100 hover:border-amber-300">نمونه دادخواست رفع تصرف عدوانی</Link>
        </div>
      </section>
      <section className="rounded-3xl border border-amber-400/20 bg-amber-400/5 p-6 sm:p-8">
        <h2 className="text-xl font-black text-white">برای تنظیم اختصاصی سند قضایی</h2><p className="mt-3 text-sm leading-8 text-slate-300">اگر متن مناسب را پیدا نکرده اید یا تنظیم سند به بررسی مدارک و جزئیات پرونده وابسته است، می توانید درخواست خود را برای بررسی و تنظیم اختصاصی ارسال کنید. نتیجه رسیدگی قضایی قابل تضمین نیست.</p>
        <Link href="/services/document-writing" className="mt-5 inline-flex rounded-xl bg-amber-300 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-amber-200">مشاهده خدمات تنظیم اسناد</Link>
      </section>
      <section id="faq" className="space-y-4"><h2 className="text-xl font-black text-white">پرسش های متداول</h2><div className="space-y-3">
        <details className="rounded-xl border border-slate-800 bg-slate-900/40 p-4"><summary className="cursor-pointer font-bold text-slate-100">آیا نمونه های اسناد قضایی برای همه پرونده ها قابل استفاده هستند؟</summary><p className="mt-3 text-sm leading-7 text-slate-300">خیر. نمونه ها قالب عمومی هستند و باید با موضوع، خواسته، مدارک و مرحله واقعی پرونده تطبیق داده شوند.</p></details>
        <details className="rounded-xl border border-slate-800 bg-slate-900/40 p-4"><summary className="cursor-pointer font-bold text-slate-100">برای مطالبه طلب، دادخواست مناسب است یا شکواییه؟</summary><p className="mt-3 text-sm leading-7 text-slate-300">اگر موضوع صرفا مطالبه یک حق یا طلب مدنی باشد، معمولا مسیر حقوقی و دادخواست مطرح است؛ اما اگر رفتار دارای وصف مجرمانه نیز ادعا می شود، بررسی جداگانه عناصر جرم و مسیر کیفری لازم است.</p></details>
        <details className="rounded-xl border border-slate-800 bg-slate-900/40 p-4"><summary className="cursor-pointer font-bold text-slate-100">آیا اظهارنامه جای دادخواست را می گیرد؟</summary><p className="mt-3 text-sm leading-7 text-slate-300">خیر. اظهارنامه وسیله ابلاغ رسمی مطالبه یا اظهارات در شرایط مقرر است و به خودی خود جای طرح دعوا و حکم دادگاه را نمی گیرد.</p></details>
      </div></section>
    </main>
  </>;
}
