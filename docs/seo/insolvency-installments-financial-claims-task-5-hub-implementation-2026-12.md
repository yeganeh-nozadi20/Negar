# گزارش تسک ۵: ایجاد هاب نمونه های اعسار و تقسیط

**تاریخ:** ۱۴۰۵/۱۰/۰۳ (۲۴ دسامبر ۲۰۲۶)
**مخزن:** `yeganeh-nozadi20/Negar`
**شاخه:** `seo/insolvency-installments-financial-claims`

## مبنای داده سرچ کنسول
پراپرتی `sc-domain:negaresh-yar.ir`، نوع جستجو Web، بازه های ۲۳ سپتامبر تا ۲۱ دسامبر ۲۰۲۶ و ۲۴ نوامبر تا ۲۱ دسامبر ۲۰۲۶.

| صفحه | کلیک ۹۰ روز | نمایش ۹۰ روز | کلیک ۲۸ روز | نمایش ۲۸ روز | میانگین جایگاه ۲۸ روز |
|---|---:|---:|---:|---:|---:|
| `/samples/insolvency-appeal-court-fee-form` | ۲۹۲ | ۴٬۷۵۵ | ۲۲۶ | ۳٬۷۴۶ | ۴٫۹۸ |
| `/samples/fine-installment-petition` | ۱۵۶ | ۱٬۲۶۲ | ۸۴ | ۶۲۶ | ۵٫۰۵ |
| `/samples/insolvency` | ۶۶ | ۱٬۵۲۹ | ۵۴ | ۱٬۳۱۳ | ۶٫۶۵ |
| `/samples/court-fee-insolvency` | ۵۰ | ۵۴۶ | ۴۷ | ۵۱۹ | ۶٫۳۶ |
| `/samples/litigation-cost-insolvency-petition` | ۳ | ۶۲ | ۳ | ۶۲ | ۷٫۴۵ |

کوئری های سطح صفحه در ۲۸ روز برای «فرم اعسار از هزینه دادرسی مرحله تجدید نظر» جایگاه ۲٫۳۵ و برای «نمونه دادخواست اعسار از پرداخت جزای نقدی» جایگاه ۳٫۰۲ داشته اند. عنوان، توضیحات متا، H1 و Canonical صفحات نمونه حفظ شده اند.

## تصمیم معماری
- هاب مستقل در `/samples/insolvency-and-installments` ساخته شد؛ صفحه `/samples/insolvency` همچنان مالک نمونه اعسار از محکوم به مدنی باقی می ماند.
- هاب نقش انتخاب مسیر و ناوبری دارد و محتوای کامل، فرم و دانلود صفحات اصلی را تکرار نمی کند.
- سه مسیر هزینه دادرسی از هم تفکیک شده اند: فرم تجدیدنظر، اعسار ضمن دادخواست اصلی و دادخواست جداگانه پس از اخطار رفع نقص.
- تقسیط جزای نقدی به عنوان تقاضای کیفری ماده ۵۲۹ معرفی شده و از دادخواست مدنی اعسار تفکیک شده است.
- مهلت اجرای احکام فقط به عنوان مسیر مکمل و جداگانه معرفی شده است.
- دیه، مهریه و تقسیط بانکی در این هاب ادغام نشده اند.

## لینک سازی
- هاب از بانک عمومی نمونه اسناد لینک می گیرد.
- پیلار دانشی اعسار به هاب لینک می دهد.
- پنج صفحه اصلی نمونه به هاب لینک برگشتی می دهند.
- هاب به دو خدمت تخصصی هزینه دادرسی و اعسار از محکوم به لینک می دهد.

## Schema و فنی
- یک `@graph` شامل Organization، WebSite، WebPage/CollectionPage، BreadcrumbList، ItemList و FAQPage.
- Canonical هاب مستقل است؛ URLهای قبلی، Canonical و مسیرهای دانلود حفظ می شوند.
- هیچ فایل محافظت شده P0، تمپلیت مشترک، API دانلود، ماشین حساب، Sitemap یا robots تغییر نمی کند.
- هیچ تغییری در `main`، دامنه اصلی یا تنظیمات دامنه انجام نشده است.

## فایل های تغییر یافته
- `src/app/samples/insolvency-and-installments/page.tsx` (جدید)
- `src/components/samples/InsolvencySamplesPillarClient.tsx` (جدید)
- `src/components/samples/SamplesPageClient.tsx`
- `src/data/knowledge/what-is-insolvency.ts`
- `src/data/samples/insolvency.ts`
- `src/data/samples/court-fee-insolvency.ts`
- `src/data/samples/insolvency-appeal-court-fee-form.ts`
- `src/data/samples/litigation-cost-insolvency-petition.ts`
- `src/data/samples/fine-installment-petition.ts`
- `docs/seo/insolvency-installments-financial-claims-task-5-hub-implementation-2026-12.md`

## وضعیت پذیرش
پس از Commit باید Build، TypeScript، ESLint، کنترل diff، وضعیت Preview Vercel و URL آزمایشی بررسی شود. تا پایان استانداردسازی همه خوشه ها و تایید صریح کاربر، دامنه اصلی نباید به پروژه آزمایشی متصل شود.
