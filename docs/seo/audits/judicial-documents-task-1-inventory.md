# گزارش ممیزی تسک ۱: موجودی و مرزبندی اولیه خوشه اسناد قضایی

- وبگاه: https://www.negaresh-yar.ir
- مخزن: https://github.com/yeganeh-nozadi20/Negar
- شاخه مبنا: `main`
- SHA مبنا: `f145d2ee8cd76be745ac17bc16c54dd3437f7b33`
- شاخه کاری: `seo/judicial-documents-cluster-standardization`
- تاریخ ممیزی: 2026-12-30
- ماهیت این گزارش: ممیزی فقط خواندنی؛ بدون تغییر در کد یا محتوای سایت

## ۱. موجودی بانک نمونه ها

در `src/data/samples/index.ts` آرایه `allSamplesList` شامل ۲۴۳ مدخل است. آرایه `rawSamples` در `src/lib/stores/samples-store.ts` نیز ۲۴۳ مدخل دارد. این دو عدد جداگانه اندازه گیری شده اند و نباید با تعداد صفحات یک خوشه خاص اشتباه گرفته شوند.

بانک نمونه ها ۲۸ دسته محتوایی دارد. مهم ترین دسته های مرتبط با اسناد قضایی عبارت اند از:

| دسته | تعداد |
|---|---:|
| دادخواست های حقوقی | ۶۵ |
| درخواست های قضایی | ۳۲ |
| اوراق و دادخواست های قضایی | ۱۲ |
| شکواییه و امور کیفری | ۱۳ |
| اعتراض و تجدیدنظر | ۹ |
| وثیقه و قرارهای تامین | ۸ |
| اجرای احکام و ارفاق های قانونی | ۷ |
| دعاوی اسناد تجاری و وصول مطالبات | ۳ |
| اعسار و محکومیت مالی | ۲ |
| اظهارنامه | ۱ |

## ۲. دوازده صفحه در دسته اصلی اوراق و دادخواست های قضایی

این دوازده صفحه دقیقا در دسته `اوراق و دادخواست های قضایی` در رجیستری عمومی ثبت شده اند:

1. `/samples/petition` — نمونه دادخواست حقوقی ثنا
2. `/samples/legal-brief` — نمونه لایحه دفاعیه حقوقی و کیفری
3. `/samples/complaint` — نمونه شکواییه کیفری دادسرا
4. `/samples/appeal` — نمونه لایحه تجدیدنظرخواهی
5. `/samples/insolvency` — نمونه دادخواست اعسار و تقسیط
6. `/samples/legal-notice` — نمونه اظهارنامه رسمی ثنا
7. `/samples/check-civil-claim` — دادخواست مطالبه وجه چک
8. `/samples/promissory-note-claim` — دادخواست مطالبه وجه سفته
9. `/samples/eviction-expired-lease` — دستور تخلیه پس از پایان مدت اجاره
10. `/samples/eviction-nonpayment-rent` — دادخواست تخلیه به علت عدم پرداخت اجاره بها
11. `/samples/rent-deposit-claim` — دادخواست مطالبه ودیعه مسکن
12. `/samples/property-possession-claim` — دادخواست رفع تصرف عدوانی

این فهرست، مرز اولیه قابل اتکا برای بررسی ساختار دسته اصلی است؛ اما مرز نهایی خوشه باید در تسک ۲ با نیت جستجو، GSC و خوشه های محافظت شده تطبیق داده شود.

## ۳. دسته های مجاور که باید در معماری بررسی شوند

این دسته ها به موضوع تنظیم اسناد قضایی نزدیک اند، اما نباید بدون تحلیل نیت جستجو و مالکیت موضوعی، همگی به صورت خودکار در یک هاب ادغام شوند:

- ۶۵ صفحه دادخواست های حقوقی
- ۳۲ صفحه درخواست های قضایی
- ۱۳ صفحه شکواییه و امور کیفری
- ۹ صفحه اعتراض و تجدیدنظر
- ۸ صفحه وثیقه و قرارهای تامین
- ۷ صفحه اجرای احکام و ارفاق های قانونی
- صفحات اعسار، اسناد تجاری، مزایده، خانواده و دعاوی ملکی

خوشه های موفق و مستقل مانند وثیقه، مزایده، اعسار و ابلاغ الکترونیک باید مالکیت موضوعی خود را حفظ کنند. اتصال متقابل با لینک های مرتبط مجاز است؛ ادغام بی دلیل ساختارها مجاز نیست.

## ۴. لایه دانش و آموزش شناسایی شده

صفحات آموزشی اصلی که در ممیزی اولیه شناسایی شدند:

- `/knowledge/what-is-petition`
- `/knowledge/what-is-legal-notice`
- `/knowledge/what-is-legal-brief`
- `/knowledge/petition-vs-complaint`
- `/knowledge/how-to-write-complaint`
- `/knowledge/how-to-appeal-court-decision`
- `/knowledge/how-to-object-prosecution-orders`
- `/knowledge/what-is-insolvency`

این صفحات باید از نظر نقش آموزشی، لینک های ورودی و خروجی، تداخل کوئری و امکان ایجاد یک راهنمای مادر بررسی شوند.

## ۵. لایه خدمات شناسایی شده

خدمات مرتبط با تنظیم و تفسیر اسناد قضایی:

- `/services/petition-writing`
- `/services/legal-notice`
- `/services/legal-brief`
- `/services/appeal`
- `/services/insolvency-petition`
- `/services/insolvency-court-fee`
- `/services/insolvency-from-judgment`
- `/services/cybercrime-complaint`
- `/services/document-writing`
- `/services/court-document-explainer`

صفحه عمومی تنظیم اسناد ممکن است با خدمات تخصصی هم پوشانی داشته باشد؛ تعیین نقش هر URL به تحلیل GSC و تفکیک نیت تجاری موکول می شود.

## ۶. فایل ها و زیرساخت مشترک مرتبط

- `src/data/samples/index.ts`
- `src/data/samples/types.ts`
- `src/lib/stores/samples-store.ts`
- `src/app/samples/page.tsx`
- `src/components/samples/SamplesPageClient.tsx`
- `src/app/samples/[slug]/page.tsx`
- `src/components/samples/SampleLandingPageTemplate.tsx`
- `src/components/knowledge/KnowledgeArticleTemplate.tsx`
- `src/components/services/LandingPageTemplate.tsx`

`src/components/samples/SampleLandingPageTemplate.tsx` از فایل های محافظت شده P0 است و بدون مجوز صريح جداگانه تغییر نخواهد کرد.

## ۷. محدودیت های اجرایی و حفاظت

- این گزارش صرفا موجودی و نقشه اولیه است؛ هیچ فایل اجرایی سایت تغییر نکرده است.
- هیچ Build، Preview Deployment یا Production Deployment اجرا نشده است.
- هیچ URL، Slug، Canonical، Sitemap یا رفتار دانلود تغییر نکرده است.
- فایل های محافظت شده P0 دست نخورده باقی مانده اند.
- شاخه کاری از SHA فعلی `main` ساخته شده و شاخه قدیمی `seo/judicial-document-cluster-standardization-2026-12-25` عمدا دست نخورده باقی مانده است.

## ۸. خروجی و ادامه کار

خروجی تسک ۱: موجودی ۲۴۳ مدخل بانک نمونه، فهرست ۱۲ صفحه دسته اصلی، دسته های مجاور، صفحات آموزشی، خدمات و فایل های زیرساختی.

در تسک ۲، این نقشه با سند استاندارد خوشه موفق اداری، پیاده سازی واقعی خوشه اداری، داده های تازه سرچ کنسول، سلامت ایندکس و نیت جستجوی صفحات تطبیق داده می شود. مرز نهایی خوشه و ماتریس شکاف در آن مرحله تعیین خواهد شد.
