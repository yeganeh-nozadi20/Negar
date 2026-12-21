import Link from 'next/link';
import { Metadata } from 'next';

const canonicalUrl = 'https://www.negaresh-yar.ir/samples/bail';

const sampleGroups = [
  {
    id: 'deposit-and-replacement',
    title: 'تودیع و تعویض وثیقه',
    description: 'برای معرفی اولیه سند، ارزیابی وثیقه یا جایگزین کردن مال و سندی که قبلا به عنوان وثیقه معرفی شده است.',
    items: [
      {
        href: '/samples/bail-acceptance-request',
        title: 'راهنمای بررسی قبولی اولیه و ارزیابی سند وثیقه',
        description: 'برای پیگیری ارزیابی و ارائه اولیه سند به عنوان وثیقه؛ پذیرش نهایی با مرجع قضایی است.',
        distinction: 'تودیع اولیه',
      },
      {
        href: '/samples/bail-substitution',
        title: 'نمونه درخواست تعویض یا جایگزینی وثیقه',
        description: 'برای تغییر مال یا سند وثیقه موجود، بدون آنکه موضوع اصلی تغییر نوع قرار به کفالت باشد.',
        distinction: 'تعویض مال یا سند',
      },
    ],
  },
  {
    id: 'change-order',
    title: 'تبدیل نوع قرار یا کاهش مبلغ وثیقه',
    description: 'برای زمانی که موضوع درخواست، تغییر نوع قرار تأمین یا تقلیل مبلغ وثیقه است.',
    items: [
      {
        href: '/samples/bail-to-surety',
        title: 'نمونه درخواست تبدیل قرار وثیقه به کفالت',
        description: 'برای درخواست تغییر نوع قرار وثیقه به کفالت و معرفی کفیل با مدارک متناسب.',
        distinction: 'تبدیل به کفالت',
      },
      {
        href: '/samples/bail-reduction',
        title: 'نمونه درخواست تخفیف و کاهش مبلغ وثیقه',
        description: 'برای تقاضای کاهش مبلغ قرار وثیقه؛ نه اعتراض مستقل به اصل قرار.',
        distinction: 'تقلیل مبلغ',
      },
      {
        href: '/samples/detention-to-bail',
        title: 'نمونه لایحه تبدیل قرار بازداشت موقت به وثیقه',
        description: 'برای وضعیتی که متهم تحت بازداشت موقت است و درخواست تبدیل یا رفع بازداشت مطرح می شود.',
        distinction: 'تبدیل بازداشت موقت',
      },
    ],
  },
  {
    id: 'objection',
    title: 'اعتراض به قرار تأمین کیفری',
    description: 'برای بررسی نمونه اعتراض به قرار تأمین یا وثیقه در مواردی که اعتراض قانونی و متناسب با وضعیت پرونده مطرح است.',
    items: [
      {
        href: '/samples/objection-to-criminal-security',
        title: 'نمونه لایحه اعتراض به قرار وثیقه و تأمین کیفری',
        description: 'برای اعتراض به اصل قرار یا تصمیم مرتبط در حدود مقررات قابل اعمال؛ با درخواست ساده کاهش مبلغ یکسان نیست.',
        distinction: 'اعتراض به قرار',
      },
    ],
  },
  {
    id: 'release',
    title: 'فک تعهد ضامن یا رفع بازداشت سند',
    description: 'این دو موضوع از نظر مرحله پرونده و اقدام مورد درخواست متفاوت اند؛ نمونه متناسب را بر اساس وضعیت انتخاب کنید.',
    items: [
      {
        href: '/samples/bail-release-surety-request',
        title: 'نمونه درخواست انصراف کفیل و فک تعهد ضمانت',
        description: 'برای پیگیری موضوع انصراف کفیل یا وثیقه گذار و فک تعهد در وضعیت پرونده مربوط.',
        distinction: 'فک تعهد ضامن',
      },
      {
        href: '/samples/release-of-bail',
        title: 'نمونه درخواست رفع بازداشت سند و فک وثیقه',
        description: 'برای پیگیری رفع اثر ثبتی از سند پس از تحقق سبب قانونی آزادسازی وثیقه.',
        distinction: 'رفع بازداشت سند',
      },
    ],
  },
];

const faqs = [
  {
    question: 'تفاوت تعویض وثیقه با تبدیل وثیقه به کفالت چیست؟',
    answer: 'در تعویض وثیقه، موضوع اصلی جایگزین کردن مال یا سند وثیقه است. در تبدیل به کفالت، درخواست درباره تغییر نوع قرار از وثیقه به کفالت و معرفی کفیل است.',
  },
  {
    question: 'برای تودیع اولیه سند ملکی کدام نمونه مناسب است؟',
    answer: 'برای معرفی اولیه سند و پیگیری ارزیابی آن، نمونه تودیع و قبولی وثیقه را بررسی کنید. اگر سند قبلا معرفی شده و قرار است با مال دیگری جایگزین شود، نمونه تعویض وثیقه مناسب تر است.',
  },
  {
    question: 'درخواست کاهش مبلغ وثیقه با اعتراض به قرار تأمین یکسان است؟',
    answer: 'خیر. تقلیل مبلغ، درخواست کاهش میزان وثیقه است؛ اعتراض به قرار، مسیر متفاوتی دارد و باید با توجه به نوع تصمیم، مرحله رسیدگی و مقررات مربوط بررسی شود.',
  },
  {
    question: 'فک تعهد کفیل با رفع بازداشت ثبتی سند چه تفاوتی دارد؟',
    answer: 'فک تعهد کفیل یا وثیقه گذار به مسئولیت شخص ضامن و وضعیت پرونده مربوط است. رفع بازداشت ثبتی سند درباره پیگیری رفع اثر از سابقه بازداشت ملک پس از تحقق سبب قانونی آزادسازی است.',
  },
  {
    question: 'آیا ثبت درخواست تبدیل، تخفیف یا فک وثیقه نتیجه را تضمین می کند؟',
    answer: 'خیر. پذیرش درخواست، نوع تأمین و آثار آن به وضعیت پرونده، مدارک، مقررات قابل اعمال و تصمیم مرجع قضایی بستگی دارد.',
  },
];

const sampleItems = sampleGroups.flatMap((group) => group.items);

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
      name: 'بانک نمونه درخواست وثیقه و لوایح قرارهای تأمین کیفری',
      description: 'مرجع انتخاب نمونه های تودیع و تعویض وثیقه، تبدیل به کفالت، تخفیف مبلغ، تبدیل بازداشت موقت، اعتراض و فک وثیقه.',
      inLanguage: 'fa-IR',
      isPartOf: { '@id': 'https://www.negaresh-yar.ir/#website' },
      breadcrumb: { '@id': canonicalUrl + '#breadcrumb' },
      hasPart: sampleItems.map((item) => ({
        '@type': 'WebPage',
        name: item.title,
        url: 'https://www.negaresh-yar.ir' + item.href,
      })),
    },
    {
      '@type': 'BreadcrumbList',
      '@id': canonicalUrl + '#breadcrumb',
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
          name: 'نمونه های وثیقه',
          item: canonicalUrl,
        },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': canonicalUrl + '#faq',
      isPartOf: { '@id': canonicalUrl },
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
  ],
};

export const metadata: Metadata = {
  title: 'نمونه درخواست وثیقه و قرارهای تأمین کیفری',
  description: 'نمونه درخواست تودیع و تعویض وثیقه، تبدیل وثیقه به کفالت، کاهش مبلغ قرار، تبدیل بازداشت موقت، اعتراض و فک وثیقه را بر اساس وضعیت پرونده انتخاب کنید.',
  alternates: { canonical: canonicalUrl },
  openGraph: {
    title: 'بانک نمونه درخواست وثیقه و لوایح قرارهای تأمین کیفری',
    description: 'انتخاب نمونه مناسب برای تودیع، تعویض، تبدیل، تقلیل، اعتراض و فک وثیقه با توضیح تفاوت هر درخواست.',
    type: 'website',
    url: canonicalUrl,
    siteName: 'نگارش یار',
    locale: 'fa_IR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'نمونه درخواست وثیقه و قرارهای تأمین کیفری | نگارش یار',
    description: 'مرجع انتخاب نمونه درخواست وثیقه و لوایح قرارهای تأمین کیفری.',
  },
};

export default function BailSamplesHubPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
      />
      <main dir="rtl" className="mx-auto w-full max-w-6xl px-4 py-8 sm:py-12 space-y-12 text-right">
        <header className="rounded-3xl border border-slate-800 bg-gradient-to-b from-[#0C1425] via-slate-900 to-[#070B15] px-5 py-9 sm:px-10 sm:py-12">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-slate-400">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/" className="hover:text-[#E5C158]">صفحه اصلی</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/samples" className="hover:text-[#E5C158]">بانک نمونه اسناد</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#E5C158]">نمونه های وثیقه</li>
            </ol>
          </nav>
          <p className="mb-3 inline-flex rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold text-amber-300">
            مرجع انتخاب نمونه های وثیقه
          </p>
          <h1 className="max-w-4xl text-2xl font-black leading-relaxed text-white sm:text-4xl">
            بانک نمونه درخواست وثیقه و لوایح قرارهای تأمین کیفری
          </h1>
          <p className="mt-4 max-w-4xl text-sm leading-8 text-slate-300 sm:text-base">
            برای انتخاب متن مناسب، ابتدا مشخص کنید درخواست شما درباره تودیع اولیه سند، تعویض وثیقه، تبدیل قرار به کفالت، کاهش مبلغ، اعتراض یا آزادسازی وثیقه است. نمونه های این صفحه بر اساس همین تفاوت ها دسته بندی شده اند تا درخواست های متفاوت با یکدیگر اشتباه نشوند.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/knowledge/what-is-bail" className="inline-flex items-center rounded-xl border border-slate-700 px-4 py-3 text-sm font-bold text-slate-200 hover:border-[#E5C158] hover:text-[#E5C158]">
              راهنمای وثیقه و کفالت
            </Link>
            <Link href="/services/bail-reduction" className="inline-flex items-center rounded-xl bg-[#E5C158] px-4 py-3 text-sm font-black text-[#070B15] hover:brightness-110">
              تنظیم لایحه تخفیف وثیقه
            </Link>
            <Link href="/services/bail-to-surety" className="inline-flex items-center rounded-xl border border-slate-700 px-4 py-3 text-sm font-bold text-slate-200 hover:border-[#E5C158] hover:text-[#E5C158]">
              تنظیم لایحه تبدیل وثیقه به کفالت
            </Link>
          </div>
        </header>

        <section aria-labelledby="bail-choice-title" className="space-y-4">
          <h2 id="bail-choice-title" className="text-xl font-black text-white sm:text-2xl">کدام نمونه برای وضعیت پرونده شما مناسب است؟</h2>
          <p className="max-w-4xl text-sm leading-8 text-slate-300">
            تفاوت اصلی نمونه ها در نوع اقدام و مرحله پرونده است. تعویض سند با تبدیل قرار به کفالت یکی نیست؛ درخواست تقلیل مبلغ نیز با اعتراض به اصل قرار تفاوت دارد. عنوان هر نمونه را بخوانید و موردی را انتخاب کنید که با خواسته واقعی شما مطابقت دارد.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-slate-800">
            <table className="w-full min-w-[640px] border-collapse text-sm">
              <thead className="bg-slate-900 text-slate-200">
                <tr>
                  <th className="p-3 text-right">موضوع درخواست</th>
                  <th className="p-3 text-right">نمونه مناسب</th>
                  <th className="p-3 text-right">مرز کاربرد</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                <tr><td className="p-3">تودیع اولیه</td><td className="p-3">قبولی و ارزیابی وثیقه</td><td className="p-3">معرفی نخستین سند یا مال به عنوان وثیقه</td></tr>
                <tr><td className="p-3">تعویض وثیقه</td><td className="p-3">جایگزینی مال یا سند</td><td className="p-3">تغییر مال وثیقه، نه تغییر نوع قرار</td></tr>
                <tr><td className="p-3">تبدیل به کفالت</td><td className="p-3">معرفی کفیل</td><td className="p-3">درخواست تغییر نوع قرار از وثیقه به کفالت</td></tr>
                <tr><td className="p-3">کاهش مبلغ</td><td className="p-3">تقلیل وثیقه</td><td className="p-3">درخواست کاهش مبلغ قرار</td></tr>
                <tr><td className="p-3">اعتراض</td><td className="p-3">اعتراض به قرار تأمین</td><td className="p-3">بررسی مسیر اعتراض به اصل قرار در مورد قابل اعتراض</td></tr>
                <tr><td className="p-3">آزادسازی</td><td className="p-3">فک تعهد یا رفع بازداشت سند</td><td className="p-3">دو مسیر متفاوت بر اساس نوع تعهد و مرحله پرونده</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        {sampleGroups.map((group) => (
          <section key={group.id} aria-labelledby={group.id + '-title'} className="space-y-5">
            <div className="space-y-2">
              <h2 id={group.id + '-title'} className="text-xl font-black text-white sm:text-2xl">{group.title}</h2>
              <p className="max-w-4xl text-sm leading-7 text-slate-400">{group.description}</p>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {group.items.map((item) => (
                <article key={item.href} className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/60 p-5 transition-colors hover:border-[#E5C158]/50">
                  <div>
                    <span className="inline-flex rounded-full border border-[#E5C158]/20 bg-[#E5C158]/10 px-2.5 py-1 text-[11px] font-bold text-[#E5C158]">{item.distinction}</span>
                    <h3 className="mt-3 text-base font-bold leading-7 text-white">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-300">{item.description}</p>
                  </div>
                  <Link href={item.href} className="mt-5 inline-flex w-fit items-center rounded-xl bg-slate-800 px-4 py-2.5 text-xs font-bold text-slate-100 hover:bg-[#E5C158] hover:text-[#070B15]">
                    مشاهده نمونه و توضیحات
                  </Link>
                </article>
              ))}
            </div>
          </section>
        ))}

        <section className="rounded-3xl border border-slate-800 bg-slate-900/50 p-5 sm:p-8">
          <h2 className="text-xl font-black text-white">راهنمای انتخاب و خدمات مرتبط</h2>
          <p className="mt-3 max-w-4xl text-sm leading-8 text-slate-300">
            اگر هنوز تفاوت وثیقه، کفالت، تبدیل قرار و فک وثیقه برای شما روشن نیست، ابتدا راهنمای آموزشی را مطالعه کنید. اگر موضوع پرونده با نمونه عمومی تفاوت دارد، امکان سفارش تنظیم متن اختصاصی متناسب با مدارک و وضعیت پرونده وجود دارد. تنظیم متن به معنای تضمین پذیرش درخواست یا آزادی متهم نیست و تصمیم نهایی با مرجع قضایی است.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/knowledge/what-is-bail" className="font-bold text-[#E5C158] underline underline-offset-4">مطالعه راهنمای وثیقه و کفالت</Link>
            <Link href="/services/bail-reduction" className="font-bold text-[#E5C158] underline underline-offset-4">خدمت تنظیم درخواست تخفیف وثیقه</Link>
            <Link href="/services/bail-to-surety" className="font-bold text-[#E5C158] underline underline-offset-4">خدمت تنظیم درخواست تبدیل وثیقه به کفالت</Link>
          </div>
        </section>

        <section id="faq" className="space-y-4">
          <h2 className="text-xl font-black text-white sm:text-2xl">پرسش های متداول درباره انتخاب نمونه وثیقه</h2>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <details key={faq.question} className="group rounded-2xl border border-slate-800 bg-slate-900/50 p-4">
                <summary className="cursor-pointer list-none font-bold leading-7 text-slate-100 marker:hidden">{faq.question}</summary>
                <p className="mt-3 border-t border-slate-800 pt-3 text-sm leading-8 text-slate-300">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
