import React from 'react';
import Link from 'next/link';
import { Container } from '@/components/ui/container';
import {
  FileText,
  Clock,
  Scale,
  Layers,
  AlertTriangle,
  BookOpen,
  Coins,
  HeartHandshake,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  Building,
  Home,
  FileCheck,
} from 'lucide-react';

export function PetitionWritingGuideSection() {
  return (
    <section className="relative space-y-12">
      <Container>
        {/* Header Badge & Title */}
        <div className="text-center space-y-3 mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5C158]/10 border border-[#E5C158]/30 text-[#E5C158] text-xs font-bold">
            <Sparkles className="w-4 h-4" />
            <span>راهنمای جامع و کاربردی تنظیم دادخواست حقوقی</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white">
            دادخواست نویسی تخصصی؛ از بررسی پرونده تا تنظیم متن قابل ثبت
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed">
            بررسی شرح پرونده، تعیین خواسته و بهای آن، انتخاب دلایل و منضمات و تنظیم متن دادخواست متناسب با موضوع دعوا؛ ثبت رسمی پس از تحویل متن از مسیرهای قانونی انجام می‌شود.
          </p>
        </div>

        {/* Section 1: What is a Petition */}
        <div id="what-is-petition" className="bg-[#0D1424] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E5C158]/10 border border-[#E5C158]/30 flex items-center justify-center text-[#E5C158]">
              <FileText className="w-5 h-5" />
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              ۱. دادخواست نویسی تخصصی چه ارکانی را پوشش می‌دهد؟
            </h3>
          </div>

          <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed text-justify">
            <p>
              در نظام قضایی ایران و بر اساس ماده ۴۸ قانون آیین دادرسی مدنی، <strong>«دادخواست» (Petition / Lawsuit Declaration)</strong> فرم و سند رسمی مکتوبی است که به وسیله آن شخص خواهان (مدعی) تقاضای رسیدگی به حق تضییع‌شده یا مطالبه طلب خود را از مرجع قضایی (دادگاه عمومی حقوقی، دادگاه خانواده یا شورای حل اختلاف) درخواست می‌نماید. رسیدگی در محاکم حقوقی صرفاً با تقدیم دادخواست استاندارد آغاز می‌شود.
            </p>
            <p>
              دادخواست حاوی ارکان کلیدی و الزامآوری مانند مشخصات دقیق خواهان و خوانده، تعیین دقیق موضوع خواسته، تقویم و تعیین بهای خواسته، فهرست ادله و منضمات و در نهایت شرح جامع ماوقع و استناد به مواد قانونی است. نقص در اطلاعات یا پیوست ها، حسب نوع و اهمیت آن، ممکن است به اخطار رفع نقص، رد دادخواست یا تصمیم قانونی دیگری منجر شود؛ اثر هر نقص به مقررات و وضعیت همان پرونده بستگی دارد.
            </p>
            <div className="p-4 rounded-xl bg-[#070B15] border border-amber-500/20 text-amber-200 text-xs sm:text-sm leading-relaxed">
              <strong>نکته مهم:</strong> دادگاه اصولا در حدود خواسته ای که به درستی طرح شده رسیدگی می کند؛ بنابراین درج روشن و منجز خواسته اهمیت دارد و نباید فرض کرد مطالبه ای که مطرح نشده، خودبه خود مورد حکم قرار می گیرد.
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              برای آشنایی با ارکان و ساختار این سند، <Link href="/knowledge/what-is-petition" className="text-[#E5C158] underline font-bold">راهنمای ارکان دادخواست حقوقی</Link> را بخوانید و برای مشاهده قالب، <Link href="/samples/petition" className="text-[#E5C158] underline font-bold">نمونه دادخواست حقوقی</Link> را ببینید.
            </p>
          </div>
        </div>

        {/* Section 2: When do we need a petition */}
        <div id="when-needed" className="bg-[#0D1424] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E5C158]/10 border border-[#E5C158]/30 flex items-center justify-center text-[#E5C158]">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              ۲. تنظیم دادخواست حقوقی برای چه نوع پرونده‌هایی لازم است؟
            </h3>
          </div>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            هرگاه موضوع اختلاف باید از مسیر دادخواست در مرجع قضایی صالح پیگیری شود، متن دادخواست باید خواسته و مبنای ادعا را متناسب با نوع رابطه حقوقی و مدارک موجود توضیح دهد. انتخاب مرجع و عنوان خواسته به موضوع و شرایط پرونده بستگی دارد. نمونه های رایج عبارتند از:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
              <div className="flex items-center gap-2 text-[#E5C158] font-bold text-sm">
                <Coins className="w-4 h-4" />
                <h4>مطالبه مطالبات مالی و اسناد تجاری</h4>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                <strong>دادخواست مطالبه وجه:</strong> چک‌های صیادی برگشتی، سفته، رسیدهای عادی، فاکتورهای پرداخت‌نشده، استرداد ودیعه مسکن (پول پیش) و مطالبه خسارت تأخیر تأدیه.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
              <div className="flex items-center gap-2 text-[#E5C158] font-bold text-sm">
                <Home className="w-4 h-4" />
                <h4>دعاوی ملکی، ساختمانی و سرقفلی</h4>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                <strong>دادخواست الزام به تنظیم سند رسمی:</strong> املاک و آپارتمان‌ها، دادخواست تخلیه ید و دستور تخلیه فوری مستأجر، خلع ید غاصبانه، فسخ مبایعه‌نامه و مطالبه اجرت‌المثل ایام تصرف.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
              <div className="flex items-center gap-2 text-[#E5C158] font-bold text-sm">
                <HeartHandshake className="w-4 h-4" />
                <h4>دعاوی خانواده و زوجین</h4>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                <strong>دادخواست‌های خانواده:</strong> مطالبه مهریه، دادخواست طلاق توافقی یا به درخواست زوجه/زوج، مطالبه نفقه زوجه و فرزند، تمکین، استرداد جهیزیه و حضانت و ملاقات فرزند.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
              <div className="flex items-center gap-2 text-[#E5C158] font-bold text-sm">
                <Scale className="w-4 h-4" />
                <h4>دعاوی اعسار و تقسیط</h4>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                <strong>دادخواست اعسار:</strong> اعسار از پرداخت هزینه دادرسی یا اعسار و تقسیط محکوم به، با بررسی شرایط قانونی و مدارک مالی و استشهادیه های لازم.
              </p>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              برای پرونده های اعسار و تقسیط، جزئیات و مدارک لازم را در صفحه <Link href="/services/insolvency-petition" className="text-[#E5C158] underline font-bold">تنظیم دادخواست اعسار و تقسیط محکوم به</Link> ببینید.
            </p>
          </div>
        </div>

        {/* Section 3: Petition vs Criminal Complaint */}
        <div id="petition-vs-complaint" className="bg-[#0D1424] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E5C158]/10 border border-[#E5C158]/30 flex items-center justify-center text-[#E5C158]">
              <Scale className="w-5 h-5" />
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              ۳. انتخاب مسیر درست: دادخواست حقوقی یا شکواییه کیفری؟
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-right text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-[#E5C158] font-bold">
                  <th className="p-3">شاخص مقایسه</th>
                  <th className="p-3">دادخواست حقوقی (Civil Petition)</th>
                  <th className="p-3">شکواییه کیفری (Criminal Complaint)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                <tr>
                  <td className="p-3 font-bold text-white">مرجع صالح رسیدگی</td>
                  <td className="p-3">دادگاه حقوقی، دادگاه خانواده یا دادگاه صلح، حسب نوع دعوا و حدود صلاحیت قانونی</td>
                  <td className="p-3">دادسرا (دادیاری / بازپرسی)، دادگاه کیفری دو و یک، دادگاه انقلاب</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-white">موضوع و هدف اصلی</td>
                  <td className="p-3">احقاق حقوق مدنی، وصول مطالبات مالی، الزام به تعهدات قراردادی و امور خانواده</td>
                  <td className="p-3">مجازات مجرم به دلیل ارتکاب فعل ممنوعه قانونی (کلاهبرداری، سرقت، خیانت در امانت، ضرب‌وجرح)</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-white">عنوان طرفین</td>
                  <td className="p-3">«خواهان» (شروع‌کننده) و «خوانده» (طرف مقابل)</td>
                  <td className="p-3">«شاکی» (بزه‌دیده) و «مشتکی‌عنه / متهم»</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-white">هزینه دادرسی</td>
                  <td className="p-3">بر اساس مالی یا غیرمالی بودن دعوا، مرحله رسیدگی و تعرفه قانونی زمان ثبت محاسبه می شود؛ در صورت وجود شرایط، اعسار از هزینه دادرسی قابل بررسی است.</td>
                  <td className="p-3">هزینه های ثبت و خدمات قضایی بر اساس تعرفه جاری و نوع درخواست محاسبه می شود.</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-white">فرم و ساختار ثبت</td>
                  <td className="p-3">الزام به پر کردن برگ چاپی/الکترونیک دادخواست با تقویم خواسته و ادله اثباتی</td>
                  <td className="p-3">فرم شکواییه استاندارد بدون نیاز به تقویم مالی اولیه خواسته</td>
                </tr>
              </tbody>
            </table>
            <p className="text-sm text-slate-400 leading-relaxed">
              برای بررسی جزئیات مسیر انتخاب سند، مقاله <Link href="/knowledge/petition-vs-complaint" className="text-[#E5C158] underline font-bold">تفاوت دادخواست و شکواییه</Link> را مطالعه کنید.
            </p>
          </div>
        </div>

        {/* Section 4: Steps to Register Petition */}
        <div id="steps-to-register" className="bg-[#0D1424] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E5C158]/10 border border-[#E5C158]/30 flex items-center justify-center text-[#E5C158]">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              ۴. مراحل سفارش تنظیم دادخواست آنلاین و تحویل متن
            </h3>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#070B15] border border-slate-800">
              <span className="w-8 h-8 rounded-full bg-[#E5C158] text-[#070B15] font-black text-sm flex items-center justify-center shrink-0 mt-0.5">
                ۱
              </span>
              <div className="space-y-1">
                <h4 className="text-base font-bold text-white">ارسال شرح پرونده و مدارک</h4>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  شرح ماجرا و مدارک مرتبط مانند قرارداد، چک، رسید پرداخت یا سند را از راه ارتباطی اعلام شده ارسال می کنید.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#070B15] border border-slate-800">
              <span className="w-8 h-8 rounded-full bg-[#E5C158] text-[#070B15] font-black text-sm flex items-center justify-center shrink-0 mt-0.5">
                ۲
              </span>
              <div className="space-y-1">
                <h4 className="text-base font-bold text-white">بررسی موضوع و تعیین خواسته</h4>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  نوع دعوا، خواسته، طرفین، دلایل و مدارک بررسی می شود تا چارچوب نگارش متن متناسب با پرونده مشخص شود.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#070B15] border border-slate-800">
              <span className="w-8 h-8 rounded-full bg-[#E5C158] text-[#070B15] font-black text-sm flex items-center justify-center shrink-0 mt-0.5">
                ۳
              </span>
              <div className="space-y-1">
                <h4 className="text-base font-bold text-white">تنظیم و بازبینی متن دادخواست</h4>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  شرح ادعا، خواسته، دلایل و منضمات با توجه به مقررات مرتبط در متن منظم و متناسب با پرونده تنظیم می شود.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#070B15] border border-slate-800">
              <span className="w-8 h-8 rounded-full bg-[#E5C158] text-[#070B15] font-black text-sm flex items-center justify-center shrink-0 mt-0.5">
                ۴
              </span>
              <div className="space-y-1">
                <h4 className="text-base font-bold text-white">تحویل متن برای ثبت رسمی</h4>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  فایل نهایی تحویل می شود تا متقاضی یا نماینده قانونی او از مسیر رسمی خدمات الکترونیک قضایی اقدام به ثبت کند. ثبت نهایی بخشی از خدمت نگارش یار نیست.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Section 5: Common Mistakes in Petitions */}
        <div id="common-mistakes" className="bg-[#0D1424] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              ۵. خطاهای مهم در دادخواست نویسی و تنظیم خواسته
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
              <h4 className="text-sm font-bold text-red-400">۱. درج خواسته اشتباه یا ناقص</h4>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                برای نمونه، انتخاب عنوان خلع ید یا تخلیه بدون بررسی نوع رابطه حقوقی و مدارک می تواند به ایراد در انتخاب عنوان دعوا منجر شود.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
              <h4 className="text-sm font-bold text-red-400">۲. عدم ذکر تمامی خواندگان (عدم طرفیت)</h4>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                در دعاوی ملکی یا انحصار وراثت، چنانچه حتی یکی از وراث یا ایادی قبلی فروشنده طرف دعوا قرار نگیرد، ممکن است دعوا به علت طرف دعوا قرار ندادن اشخاص لازم با ایراد مواجه شود یا به نتیجه مورد انتظار نرسد.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
              <h4 className="text-sm font-bold text-red-400">۳. فراموش کردن مطالبه خسارت تأخیر تأدیه و دادرسی</h4>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                درخواست نکردن یا تنظیم نادرست مطالبه های تبعی ممکن است امکان رسیدگی به آنها را محدود کند؛ شرایط هر مطالبه باید جداگانه بررسی شود.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
              <h4 className="text-sm font-bold text-red-400">۴. استناد به دادخواست‌های آماده و کپی‌های اینترنتی</h4>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                متن عمومی ممکن است با خواسته، طرفین یا مدارک پرونده سازگار نباشد و به اصلاح یا تکمیل نیاز پیدا کند.
              </p>
            </div>
          </div>
        </div>

        {/* Section 6: Required Documents */}
        <div id="required-documents" className="bg-[#0D1424] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E5C158]/10 border border-[#E5C158]/30 flex items-center justify-center text-[#E5C158]">
              <FileCheck className="w-5 h-5" />
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              ۶. منضمات دادخواست و مدارک لازم برای تنظیم متن
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300">
            <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
              <div className="font-bold text-[#E5C158] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>۱. مدارک هویتی و ثبت ثنا</span>
              </div>
              <p className="text-slate-400 leading-relaxed">
                اصل و کپی کارت ملی، شناسنامه، اطلاعات تماس و ثبت‌نام در سامانه ابلاغ الکترونیک ثنا.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
              <div className="font-bold text-[#E5C158] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>۲. اسناد و ادله اثبات دعوا</span>
              </div>
              <p className="text-slate-400 leading-relaxed">
                تصویر قرارداد، مبایعه‌نامه، فاکتور، رسید بانکی، چک، گواهی عدم پرداخت و اظهارنامه قبلی.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
              <div className="font-bold text-[#E5C158] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>۳. شواهد و قرائن تکمیلی</span>
              </div>
              <p className="text-slate-400 leading-relaxed">
                استشهادیه امضاشده شهود، گزارش کارشناس تأمین دلیل، پیامک‌ها یا مکاتبات تجاری طرفین.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#070B15] border border-slate-800 p-5 space-y-3">
            <h4 className="text-base font-bold text-white">منضمات دادخواست؛ انتخاب و تنظیم پیوست‌های مرتبط</h4>
            <p className="text-sm text-slate-300 leading-relaxed">
              منضمات دادخواست باید با خواسته و شرح ماجرا ارتباط مستقیم داشته باشند. قرارداد، رسید پرداخت، چک، گواهی عدم پرداخت، مکاتبات، اظهارنامه، نظریه کارشناسی و استشهادیه فقط در صورت ارتباط با موضوع و با توجه به قواعد اثبات دعوا انتخاب می‌شوند؛ وجود هر مدرک به تنهایی اثبات کننده همه ارکان دعوا نیست.
            </p>
            <h5 className="text-sm font-bold text-[#E5C158]">ترتیب منضمات و ارجاع به مدارک در متن دادخواست</h5>
            <p className="text-sm text-slate-400 leading-relaxed">
              هر پیوست باید خوانا، قابل شناسایی و با شرح ادعا هماهنگ باشد. در متن دادخواست، به جای فهرست کردن بی هدف مدارک، مشخص می‌شود هر سند کدام بخش از ادعا را پشتیبانی می‌کند و اصل یا نسخه معتبر آن در مرحله لازم ارائه خواهد شد.
            </p>
          </div>
        </div>

        {/* Section 7: Popular Topics / Keyword Coverage */}
        <div id="petition-topics" className="bg-[#0D1424] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E5C158]/10 border border-[#E5C158]/30 flex items-center justify-center text-[#E5C158]">
              <BookOpen className="w-5 h-5" />
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              ۷. انواع دادخواست حقوقی که به تنظیم تخصصی نیاز دارند
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Topic 1: Money Claim */}
            <div className="p-5 rounded-2xl bg-[#070B15] border border-slate-800 space-y-3">
              <div className="flex items-center gap-2 text-[#E5C158] font-bold text-sm">
                <Coins className="w-4 h-4" />
                <h4>دادخواست مطالبه وجه و تامین خواسته</h4>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                مطالبه طلب بر اساس چک، سفته صیادی، رسید دستی و واریزی؛ در صورت وجود شرایط قانونی، بررسی امکان درخواست تامین خواسته برای حفظ امکان اجرای حق نیز انجام می‌شود.
              </p>
            </div>

            {/* Topic 2: Real Estate Deed */}
            <div className="p-5 rounded-2xl bg-[#070B15] border border-slate-800 space-y-3">
              <div className="flex items-center gap-2 text-[#E5C158] font-bold text-sm">
                <Building className="w-4 h-4" />
                <h4>دادخواست الزام به تنظیم سند رسمی</h4>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                الزام فروشنده به اخذ پایان‌کار، صورتمجلس تفکیکی و حضور در دفتر اسناد رسمی به همراه مطالبه وجه‌التزام و خسارت روزانه قرارداد.
              </p>
            </div>

            {/* Topic 3: Eviction */}
            <div className="p-5 rounded-2xl bg-[#070B15] border border-slate-800 space-y-3">
              <div className="flex items-center gap-2 text-[#E5C158] font-bold text-sm">
                <Home className="w-4 h-4" />
                <h4>دادخواست تخلیه ملک و دستور تخلیه</h4>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                بررسی امکان درخواست دستور تخلیه یا طرح دادخواست تخلیه با توجه به تاریخ و شرایط قرارداد، نوع رابطه استیجاری و مقررات قابل اعمال.
              </p>
            </div>

            {/* Topic 4: Divorce & Family */}
            <div className="p-5 rounded-2xl bg-[#070B15] border border-slate-800 space-y-3">
              <div className="flex items-center gap-2 text-[#E5C158] font-bold text-sm">
                <HeartHandshake className="w-4 h-4" />
                <h4>دادخواست مطالبه مهریه، طلاق و دعاوی خانواده</h4>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                تنظیم متن متناسب با موضوعاتی مانند مهریه، نفقه، تمکین، استرداد جهیزیه یا دعاوی طلاق؛ مسیر و مرجع رسیدگی به نوع خواسته و شرایط پرونده بستگی دارد.
              </p>
            </div>

            {/* Topic 5: Insolvency */}
            <div className="p-5 rounded-2xl bg-[#070B15] border border-slate-800 space-y-3">
              <div className="flex items-center gap-2 text-[#E5C158] font-bold text-sm">
                <Scale className="w-4 h-4" />
                <h4>دادخواست اعسار و تقسیط</h4>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                بررسی و تنظیم دادخواست اعسار از هزینه دادرسی یا اعسار و تقسیط محکوم به، با توجه به شرایط قانونی و مدارک مالی لازم.
              </p>
            </div>

            {/* Topic 6: General Civil */}
            <div className="p-5 rounded-2xl bg-[#070B15] border border-slate-800 space-y-3">
              <div className="flex items-center gap-2 text-[#E5C158] font-bold text-sm">
                <FileText className="w-4 h-4" />
                <h4>دادخواست تایید و تنفیذ فسخ قرارداد و دعاوی قراردادی</h4>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                تایید یا تنفیذ فسخ قرارداد، تایید بطلان معامله، مطالبه اجرت‌المثل ایام تصرف، ممانعت از حق، تصرف عدوانی و اعتراض شخص ثالث به توقیف اموال؛ عنوان خواسته با توجه به نوع قرارداد و مبنای فسخ انتخاب می‌شود.
              </p>
            </div>
          </div>
        </div>

        {/* Section 8: Clear Boundary Notice (Conversion Separation) */}
        <div className="p-6 rounded-3xl bg-gradient-to-r from-[#0C1222] via-[#0F172A] to-[#0C1222] border border-[#E5C158]/30 space-y-4">
          <div className="flex items-center gap-2 text-[#E5C158] font-bold text-sm">
            <CheckCircle2 className="w-5 h-5" />
            <span>تفکیک شفاف خدمات و نیازهای حقوقی شما در نگارش یار</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300">
            <div className="p-4 rounded-xl bg-[#070B15] border border-slate-800 space-y-1">
              <h4 className="font-bold text-white">۱. آموزش حقوقی رایگان</h4>
              <p className="text-slate-400">
                این مقالات و راهنماها به منظور افزایش دانش حقوقی عموم شهروندان و شفافیت فرآیندهای دادرسی منتشر گردیده است.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#070B15] border border-slate-800 space-y-1">
              <h4 className="font-bold text-[#E5C158]">۲. خدمت تنظیم دادخواست نگارش یار</h4>
              <p className="text-slate-400">
                این صفحه به خدمت تنظیم متن دادخواست حقوقی اختصاص دارد. برای شکواییه، اظهارنامه یا لایحه باید خدمت متناسب با همان سند انتخاب شود.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#070B15] border border-slate-800 space-y-1">
              <h4 className="font-bold text-sky-400">۳. معرفی وکیل منصف</h4>
              <p className="text-slate-400">
                برای پرونده‌های سنگین و پیچیده که نیاز به وکالت دادگستری و حضور فیزیکی در دادگاه دارند، صفحه <Link href="/lawyer-referral" className="text-[#E5C158] underline font-bold">معرفی وکیل منصف</Link> را ببینید.
              </p>
            </div>
          </div>
        </div>

        {/* Action Conversion Box */}
        <div className="bg-gradient-to-r from-[#111827] via-[#0D1424] to-[#111827] border-2 border-[#E5C158]/50 rounded-3xl p-6 sm:p-8 text-center space-y-4 shadow-xl shadow-[#E5C158]/10">
          <h3 className="text-xl sm:text-2xl font-black text-white">
            برای تنظیم متن دادخواست متناسب با پرونده خود آماده اید؟
          </h3>
          <p className="text-slate-300 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed">
            تعیین دقیق خواسته و تنظیم مستندات می‌تواند از ابهام‌ها و ایرادهای قابل پیشگیری بکاهد. متن دادخواست متناسب با پرونده خود را برای ثبت از مسیر رسمی تحویل بگیرید.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/request?service=petition-writing"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#E5C158] to-[#D4AF37] text-[#070B15] font-black text-sm shadow-lg shadow-[#E5C158]/20 hover:scale-105 transition-all flex items-center justify-center gap-2"
            >
              <span>تنظیم دادخواست متناسب با پرونده شما</span>
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <Link
              href="/samples/petition"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 font-bold text-xs sm:text-sm hover:text-white transition-colors"
            >
              مشاهده نمونه دادخواست‌های حقوقی
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
