'use client';

import React from 'react';
import Link from 'next/link';
import { Container } from '@/components/ui/container';
import {
  FileText,
  Scale,
  Layers,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  Building,
  Gavel,
  ShieldCheck,
  AlertTriangle,
  AlertOctagon,
  FileCheck2,
} from 'lucide-react';

export function JudiciaryAuctionGuideSection() {
  return (
    <section className="relative space-y-12 my-12" id="service-guide">
      <Container>
        {/* Header Badge & Title */}
        <div className="text-center space-y-3 mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5C158]/10 border border-[#E5C158]/30 text-[#E5C158] text-xs font-bold">
            <Sparkles className="w-4 h-4" />
            <span>راهنمای جامع، کاربردی و قانونی مزایدات دادگستری و اجرای احکام</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white">
            راهنمای سامانه مزایده قوه قضاییه و مزایده های اجرای احکام؛ مراحل و مقررات
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed">
            بررسی مواد ۱۱۴ تا ۱۴۷ قانون اجرای احکام مدنی، قلمرو خاص ماده ۱۲۹، مهلت تسویه ثمن، مواد ۱۳۶ و ۱۴۲، دستور انتقال سند رسمی و رأی وحدت رویه شماره ۸۴۵ دیوان عالی کشور.
          </p>
        </div>

        {/* Section 1: Definition & Scope */}
        <div id="what-is-judiciary-auction" className="bg-[#0D1424] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E5C158]/10 border border-[#E5C158]/30 flex items-center justify-center text-[#E5C158]">
              <Gavel className="w-5 h-5" />
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              ۱. مزایده اجرای احکام مدنی چیست و چه قلمروی دارد؟
            </h3>
          </div>

          <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed text-justify">
            <p>
              در نظام دادرسی حقوقی و کیفری ایران، هنگامی که حکم قطعی مبنی بر محکومیت مالی یا دستور فروش صادر می شود (نظیر مطالبه مهریه، دیه، چک، تقسیم ترکه موروثی یا مطالبات تجاری) و بدهکار از پرداخت داوطلبانه محکوم به امتناع می کند، دایره اجرای احکام دادگستری به تقاضای محکوم له اقدام به توقیف اموال منقول یا غیرمنقول وی می نماید.
            </p>
            <p>
              بر اساس <strong>ماده ۱۱۴ قانون اجرای احکام مدنی</strong>، فروش اموال توقیف شده صرفا از طریق مزایده عمومی و رقابتی امکان پذیر است. بند «الف» ماده ۱۰۸ برنامه هفتم، مزایده های الکترونیکی را در قلمرو مشخص شده در همان حکم پوشش می دهد؛ از جمله موارد مقرر درباره اموال غیر فاسدشدنی در مراجع اجرای احکام و ثبت، تصفیه امور ورشکستگی و اموال موضوع ماده ۳۰ قانون مبارزه با مواد مخدر. این حکم را نباید به همه مزایده های دولتی و اموال تملیکی تعمیم داد؛ سامانه هر آگهی باید از مرجع برگزارکننده احراز شود.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
                <div className="flex items-center gap-2 text-[#E5C158] font-bold text-sm">
                  <ShieldCheck className="w-4 h-4" />
                  <h4>مزایده اجرای احکام دادگاه</h4>
                </div>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  ناشی از رسیدگی قضایی و صدور دادنامه اجراییه در مراجع دادگستری است. قیمت پایه توسط کارشناس رسمی دادگستری ارزیابی شده و دستور انتقال رسمی سند مستقیما توسط قاضی صادر می گردد.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
                <div className="flex items-center gap-2 text-sky-400 font-bold text-sm">
                  <Scale className="w-4 h-4" />
                  <h4>تمایز با مزایدات ثبت و اموال تملیکی</h4>
                </div>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  مزایده اجرای ثبت مستقیما در دوایر اجرای اسناد رسمی اداره ثبت برگزار می شود؛ در حالی که مزایدات سازمان اموال تملیکی مختص کالاهای متروکه گمرکی و اموال قاچاق ضبط شده به نفع دولت است.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Search-intent section: official source, property and vehicle notices */}
        <div id="judiciary-auction-platform" className="bg-[#0D1424] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-5 mb-8">
          <div className="space-y-3">
            <h3 className="text-xl sm:text-2xl font-black text-white">
              سامانه مزایده املاک قوه قضاییه و سایت رسمی مزایده را چگونه پیدا کنیم؟
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed text-justify">
              برای شناسایی سامانه معتبر، ابتدا مرجع برگزارکننده و متن آگهی را بررسی کنید. عنوان «مزایده قوه قضاییه» به تنهایی نشانی یک سامانه واحد را مشخص نمی کند؛ برخی آگهی های الکترونیکی به سامانه تدارکات الکترونیکی دولت (ستاد ایران) ارجاع می دهند و مسیر سایر آگهی ها باید از مرجع درج شده در همان اطلاعیه احراز شود. پیش از ثبت نام یا پرداخت تضمین، شناسه آگهی، نام مرجع، مهلت ها و نشانی سامانه را با هم تطبیق دهید.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
              <h4 className="font-bold text-[#E5C158]">سایت رسمی مزایده قوه قضاییه کدام است؟</h4>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                نشانی معتبر را باید از آگهی و مرجع برگزارکننده دریافت کرد. اگر آگهی، ستاد ایران را معرفی کرده باشد، جزئیات همان مزایده را در سامانه ستاد پیگیری کنید؛ از ورود به درگاه های ناشناس یا پرداخت به حساب اعلام نشده خودداری کنید.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
              <h4 className="font-bold text-[#E5C158]">سایت مزایده قوه قضاییه خودرو و املاک چه تفاوتی دارد؟</h4>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                نوع مال به تنهایی سامانه برگزارکننده را تعیین نمی کند. برای خودرو، آپارتمان، زمین یا ملک تجاری، مرجع و سامانه معرفی شده در آگهی را ملاک قرار دهید و شرایط بازدید، وضعیت مال و تضمین را جداگانه بررسی کنید.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
              <h4 className="font-bold text-[#E5C158]">نحوه اطلاع از مزایده های دادگستری چگونه است؟</h4>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                آگهی را از مرجع اجرای احکام یا واحد برگزارکننده و سامانه ای که در اطلاعیه معرفی شده پیگیری کنید. ابلاغیه های مربوط به پرونده خود را نیز از مسیر رسمی ابلاغ الکترونیک بررسی کنید؛ ابلاغیه پرونده و آگهی عمومی مزایده دو موضوع جداگانه اند.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
              <h4 className="font-bold text-[#E5C158]">شرایط شرکت در مزایده ملک دادگستری چیست؟</h4>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                شرایط هر ملک در آگهی همان مزایده درج می شود؛ از جمله مهلت ثبت پیشنهاد، مدارک، مبلغ و شیوه تودیع تضمین و امکان بازدید. وضعیت ثبتی، تصرف و محدودیت های اعلام شده را پیش از تعیین قیمت بررسی کنید.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
              <h4 className="font-bold text-[#E5C158]">سایت مزایده اجرای احکام دادگستری کدام است؟</h4>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                سامانه را از آگهی رسمی و واحد اجرای احکام مربوط احراز کنید. برای همه پرونده ها یک نشانی مستقل و یکسان فرض نکنید و پیش از اقدام، شناسه آگهی و مرجع برگزارکننده را تطبیق دهید.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
              <h4 className="font-bold text-[#E5C158]">نحوه شرکت در مزایده قوه قضاییه چگونه است؟</h4>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                پس از احراز آگهی، شرایط و مهلت ها را بخوانید، مدارک و تضمین لازم را طبق همان اطلاعیه آماده کنید و ثبت نام و پیشنهاد را در سامانه معرفی شده انجام دهید. ثبت پیشنهاد باید با رعایت زمان بندی و الزامات آگهی باشد.
              </p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            برای مطالعه جزئیات مراحل و مقررات، <Link href="/knowledge/government-auction-guide" className="text-[#E5C158] hover:underline font-bold">راهنمای مراحل شرکت در مزایده دادگستری و مقررات آن</Link> را ببینید. نگارش یار سامانه رسمی برگزارکننده نیست و خدمات همراهی را بر اساس اطلاعات همان آگهی ارائه می کند.
          </p>
        </div>

        {/* Section 2: Legal Basis */}
        <div id="legal-basis" className="bg-[#0D1424] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E5C158]/10 border border-[#E5C158]/30 flex items-center justify-center text-[#E5C158]">
              <Scale className="w-5 h-5" />
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              ۲. مبانی و چارچوب قانونی مزایده، بطلان و رأی وحدت رویه ۸۴۵
            </h3>
          </div>

          <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed text-justify">
            <p>
              تشریفات قانونی مزایده در اجرای احکام مدنی بر پایه مواد ۱۱۴ تا ۱۴۷ قانون اجرای احکام مدنی استوار است. رعایت دقیق این مواد الزامی و از قواعد آمره دادرسی است:
            </p>

            <blockquote className="p-4 rounded-2xl bg-[#070B15] border-r-4 border-[#E5C158] text-slate-200 text-xs sm:text-sm font-medium leading-relaxed space-y-2">
              <p>
                <strong>ماده ۱۲۹ قانون اجرای احکام مدنی:</strong> «در مزایده حضوری برنده مزایده باید ده درصد بهای مال را فی المجلس به عنوان سپرده به مسئول فروش بدهد و باقیمانده بهای مال را حداکثر ظرف یک ماه از تاریخ مزایده بپردازد؛ در غیر این صورت ده درصد سپرده پس از کسر هزینه های عملیات اجرایی به نفع دولت ضبط و مزایده تجدید خواهد شد.»
              </p>
            </blockquote>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
                <span className="text-xs font-bold text-[#E5C158] block">ماده ۱۳۶ ق.ا.ا.م (جهات قانونی بطلان مزایده)</span>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  فروش در غیر روز، ساعت یا محلی که به موجب آگهی معین شده، ممانعت از خرید اشخاص بدون جهت قانونی یا رد بالاترین پیشنهاد، برگزاری مزایده بدون حضور نماینده دادسرا، و خرید توسط اشخاص ممنوع در ماده ۱۲۷.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
                <span className="text-xs font-bold text-[#E5C158] block">ماده ۱۴۲ و ۱۴۳ ق.ا.ا.م (شکایت و دستور انتقال)</span>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  شکایت از تنظیم صورت ملک، ارزیابی، تخلف از مقررات مزایده و سایر اقدامات دادورز باید ظرف یک هفته از تاریخ وقوع اقدام مورد اعتراض به دادگاه مربوط تسلیم شود. پیش از اظهارنظر دادگاه درباره شکایت، سند انتقال صادر نمی شود. پس از احراز صحت جریان مزایده، دستور انتقال طبق ماده ۱۴۳ صادر می شود و در صورت امتناع مالک از امضا، نماینده دادگاه مطابق ماده ۱۴۵ سند را امضا می کند.
                </p>
              </div>
            </div>

            {/* Supreme Court Opinion 845 Callout */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-[#172033] to-[#0D1424] border-2 border-[#E5C158]/50 text-slate-200 space-y-3">
              <div className="flex items-center gap-2 text-[#E5C158] font-bold text-sm sm:text-base">
                <Sparkles className="w-5 h-5 text-[#E5C158] shrink-0" />
                <span>نقطه عطف قضایی: رأی وحدت رویه شماره ۸۴۵ هیئت عمومی دیوان عالی کشور</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed text-justify">
                به موجب <strong>رأی وحدت رویه شماره ۸۴۵ مورخ ۱۴۰۲/۱۲/۰۸ هیئت عمومی دیوان عالی کشور</strong>، تایید صحت جریان مزایده توسط دادگاه صادرکننده اجراییه و صدور دستور انتقال سند رسمی موضوع ماده ۱۴۳ قانون اجرای احکام مدنی، مانع از استماع و پذیرش دعوای مستقل «ابطال مزایده و ابطال سند انتقال اجرایی» در دادگاه صلاحیت دار نخواهد بود.
              </p>
              <div className="text-xs text-amber-200 bg-amber-500/10 p-3 rounded-xl border border-amber-500/20 leading-relaxed">
                <strong>اثر حقوقی عملی:</strong> چنانچه تخلفات اساسی قانونی در جریان اجرای مزایده رخ داده باشد، تایید اولیه صحت مزایده مانع از طرح دعوای ابطال در مرجع صالح قضایی نبوده و در صورت اثبات شرایط قانونی، دادگاه می تواند نسبت به رسیدگی ماهوی و صدور حکم مقتضی اقدام نماید.
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: Judicial Criteria */}
        <div id="judicial-criteria" className="bg-[#0D1424] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E5C158]/10 border border-[#E5C158]/30 flex items-center justify-center text-[#E5C158]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              ۳. معیارهای قضایی پذیرش اعتراض و ابطال مزایده
            </h3>
          </div>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            قضات محاکم در رسیدگی به اعتراضات یا دعاوی ابطال مزایده، معیارهای زیر را به دقت ممیزی می نمایند:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
              <div className="flex items-center gap-2 text-[#E5C158] font-bold text-sm">
                <CheckCircle2 className="w-4 h-4" />
                <h4>عدم ابلاغ وقت و مفاد آگهی به محکوم علیه</h4>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                مالک مال توقیف شده باید از زمان، مکان و ارزیابی مطلع باشد تا بتواند خریدار بهتری معرفی کند یا بدهی را تسویه نماید. عدم ابلاغ قانونی موجب ابطال است.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
              <div className="flex items-center gap-2 text-[#E5C158] font-bold text-sm">
                <CheckCircle2 className="w-4 h-4" />
                <h4>بررسی فاصله زمانی کارشناسی و نوسانات ارزش مال</h4>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                چنانچه فاصله زمانی میان نظریه کارشناسی تا برگزاری مزایده قابل توجه بوده یا تغییر محسوسی در ارزش مال ایجاد شده باشد، ذی نفع می تواند موضوع تجدید ارزیابی را حسب مقررات و اوضاع و احوال پرونده نزد مرجع ذی صلاح مطرح نماید؛ لیکن فاصله زمانی به خودی خود موجب بطلان خودکار نیست و احراز ضرورت تجدید ارزیابی منوط به نظر دادگاه است.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
              <div className="flex items-center gap-2 text-[#E5C158] font-bold text-sm">
                <CheckCircle2 className="w-4 h-4" />
                <h4>حقوق اشخاص ثالث (مواد ۱۴۶ و ۱۴۷)</h4>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                چنانچه شخص ثالث نسبت به مال توقیف شده اظهار حقی نماید، طبق ماده ۱۴۶ ق.ا.ا.م در صورت استناد به حکم قطعی یا سند رسمی با تاریخ مقدم بر توقیف، رفع توقیف به عمل می آید؛ در غیر این صورت عملیات اجرایی تعقیب می گردد و مدعی حق می تواند به دادگاه شکایت کند که بر اساس ماده ۱۴۷، در صورت قوی یافتن دلایل، دادگاه قرار توقیف عملیات اجرایی را تا تعیین تکلیف نهایی صادر می نماید. برای مشاهده ساختار یک متن کاربردی، <Link href="/samples/third-party-objection-to-execution" className="text-[#E5C158] underline font-bold">نمونه دادخواست اعتراض ثالث اجرایی</Link> را ببینید.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
              <div className="flex items-center gap-2 text-[#E5C158] font-bold text-sm">
                <CheckCircle2 className="w-4 h-4" />
                <h4>تخلف خریدار در پرداخت باقیمانده ثمن</h4>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                برنده باید بها را طبق آگهی و مقررات مربوط پرداخت کند. حکم سپرده ده درصدی و سقف یک ماه ماده ۱۲۹ فقط در فرضی اعمال می شود که دادورز پرداخت بها را به وعده قرار داده باشد.
              </p>
            </div>
          </div>
        </div>

        {/* Section 4: Required Documents & Checklist */}
        <div id="required-documents" className="bg-[#0D1424] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E5C158]/10 border border-[#E5C158]/30 flex items-center justify-center text-[#E5C158]">
              <FileCheck2 className="w-5 h-5" />
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              ۴. مدارک، استعلامات و چک لیست ضروری شرکت در مزایده
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-300">
            <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
              <h4 className="font-bold text-[#E5C158] flex items-center gap-2">
                <FileText className="w-4 h-4" />
                <span>۱. حساب کاربری سامانه ستاد و گواهی امضای الکترونیک</span>
              </h4>
              <p className="text-slate-400 leading-relaxed">
                ثبت نام در پنجره ملی دولت هوشمند، احراز هویت در سامانه ستاد (setadiran.ir) و داشتن توکن امضای دیجیتال معتبر به نام پیشنهاد دهنده.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
              <h4 className="font-bold text-[#E5C158] flex items-center gap-2">
                <FileText className="w-4 h-4" />
                <span>۲. تودیع تضمین طبق شرایط آگهی</span>
              </h4>
              <p className="text-slate-400 leading-relaxed">
                تودیع مبلغ و نوع تضمین اعلام شده در آگهی و سامانه؛ درصد ثابت عمومی برای همه مزایده ها قابل فرض نیست.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
              <h4 className="font-bold text-[#E5C158] flex items-center gap-2">
                <FileText className="w-4 h-4" />
                <span>۳. استعلام سوابق ثبتی و بازداشتی های مقدم</span>
              </h4>
              <p className="text-slate-400 leading-relaxed">
                بررسی بازداشتی های سایر طلبکاران، توثیق اسناد در بانک یا وجود موقوفات از طریق استعلام ثبتی و بررسی متن آگهی حراج.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
              <h4 className="font-bold text-[#E5C158] flex items-center gap-2">
                <FileText className="w-4 h-4" />
                <span>۴. گواهی خلافی، تعویض پلاک و وضعیت تصرف ملک</span>
              </h4>
              <p className="text-slate-400 leading-relaxed">
                استعلام شماره شاسی خودرو در پلیس راهور برای اصالت قطعات و استعلام حضور مستاجر یا متصرف در آپارتمان برای صدور دستور تخلیه.
              </p>
            </div>
          </div>
        </div>

        {/* Section 5: Step-by-Step Flow */}
        <div id="steps-to-auction" className="bg-[#0D1424] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E5C158]/10 border border-[#E5C158]/30 flex items-center justify-center text-[#E5C158]">
              <Building className="w-5 h-5" />
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              ۵. مراحل گام به گام شرکت در مزایده تا اخذ سند رسمی انتقال
            </h3>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#070B15] border border-slate-800">
              <span className="w-8 h-8 rounded-full bg-[#E5C158] text-[#070B15] font-black text-sm flex items-center justify-center shrink-0 mt-0.5">
                ۱
              </span>
              <div className="space-y-1">
                <h4 className="text-base font-bold text-white">انتخاب آگهی و بررسی امکان بازدید در پنج روز پیش از فروش</h4>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  جستجوی آگهی در سامانه ستاد ایران و انجام بازدید حضوری از مال توقیفی با هماهنگی دادورز اجرای احکام مستند به ماده ۱۲۶ قانون اجرای احکام مدنی.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#070B15] border border-slate-800">
              <span className="w-8 h-8 rounded-full bg-[#E5C158] text-[#070B15] font-black text-sm flex items-center justify-center shrink-0 mt-0.5">
                ۲
              </span>
              <div className="space-y-1">
                <h4 className="text-base font-bold text-white">تودیع تضمین طبق آگهی و ثبت پیشنهاد قیمت</h4>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  واریز سیستمی ودیعه از طریق درگاه بانکی سامانه و درج رقم پیشنهادی با امضای الکترونیک قبل از زمان اتمام حراج.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#070B15] border border-slate-800">
              <span className="w-8 h-8 rounded-full bg-[#E5C158] text-[#070B15] font-black text-sm flex items-center justify-center shrink-0 mt-0.5">
                ۳
              </span>
              <div className="space-y-1">
                <h4 className="text-base font-bold text-white">بازگشایی پاکت ها، تعیین برنده و استرداد سپرده غیربرندگان</h4>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  اعلام نتیجه و تعیین تکلیف تضمین سایر شرکت کنندگان طبق آگهی و ضوابط مالی سامانه یا مرجع برگزارکننده انجام می شود؛ زمان و مبلغ استرداد باید از همان مقررات احراز شود. در صورت بروز تاخیر، می توانید با ارائه <Link href="/samples/auction-deposit-refund-request" className="text-[#E5C158] underline font-bold">نمونه درخواست استرداد تضمین مزایده</Link> پیگیری فرمایید.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#070B15] border border-slate-800">
              <span className="w-8 h-8 rounded-full bg-[#E5C158] text-[#070B15] font-black text-sm flex items-center justify-center shrink-0 mt-0.5">
                ۴
              </span>
              <div className="space-y-1">
                <h4 className="text-base font-bold text-white">انجام پرداخت طبق مهلت و شرایط آگهی</h4>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  برنده باید بهای باقی مانده را طبق مبلغ، مهلت و شیوه پرداخت مندرج در آگهی و مقررات مربوط پرداخت و رسید آن را به مرجع اجرا ارائه کند.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#070B15] border border-slate-800">
              <span className="w-8 h-8 rounded-full bg-[#E5C158] text-[#070B15] font-black text-sm flex items-center justify-center shrink-0 mt-0.5">
                ۵
              </span>
              <div className="space-y-1">
                <h4 className="text-base font-bold text-white">احراز صحت مزایده و انتقال سند (مواد ۱۴۳ و ۱۴۵)</h4>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  دادگاه پس از بررسی شکایت های احتمالی و احراز صحت جریان مزایده، دستور انتقال سند را طبق ماده ۱۴۳ صادر می کند؛ در صورت امتناع مالک از امضا، نماینده دادگاه مطابق ماده ۱۴۵ سند را امضا می کند. تحویل یا تخلیه ملک موضوعی جداگانه است (مشاهده <Link href="/samples/auction-deed-transfer-request" className="text-[#E5C158] underline font-bold">نمونه درخواست انتقال سند رسمی مزایده</Link>).
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Section 6: Comparison Matrix */}
        <div id="auction-comparison-table" className="bg-[#0D1424] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E5C158]/10 border border-[#E5C158]/30 flex items-center justify-center text-[#E5C158]">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              ۶. جدول مقایسه انواع مزایدات قضایی، ثبتی و دولتی در ایران
            </h3>
          </div>

          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            بررسی جامع ماهیت، مرجع برگزارکننده، بستر اجرا، میزان سپرده و وضعیت صدور سند مالکیت در مزایدات مختلف:
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-right text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-[#E5C158] font-bold">
                  <th className="p-3">نوع مزایده</th>
                  <th className="p-3">مرجع صالح برگزارکننده</th>
                  <th className="p-3">بستر برگزاری</th>
                  <th className="p-3">میزان ودیعه ورودی</th>
                  <th className="p-3">تضمین انتقال سند رسمی</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                <tr>
                  <td className="p-3 font-bold text-amber-400">مزایده نوبت اول اجرای احکام</td>
                  <td className="p-3">شعبه اجرای احکام مدنی دادگستری</td>
                  <td className="p-3">سامانه ستاد ایران (setadiran.ir)</td>
                  <td className="p-3 text-slate-300">طبق آگهی و مقررات</td>
                  <td className="p-3 text-emerald-400 font-bold">توسط نماینده دادگاه (ماده ۱۴۵)</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-sky-400">مزایده نوبت دوم اجرای احکام</td>
                  <td className="p-3">شعبه اجرای احکام (در صورت نبود خریدار در نوبت اول)</td>
                  <td className="p-3">سامانه ستاد ایران</td>
                  <td className="p-3 text-slate-300">طبق آگهی و مقررات</td>
                  <td className="p-3 text-emerald-400 font-bold">فروش به بالاترین قیمت پیشنهادی</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-purple-400">مزایده دوایر اجرای ثبت</td>
                  <td className="p-3">اداره ثبت اسناد و املاک (وصول مهریه و چک)</td>
                  <td className="p-3">سامانه حراج الکترونیک ثبت اسناد</td>
                  <td className="p-3 text-slate-300">طبق مقررات و آگهی مربوط</td>
                  <td className="p-3 text-sky-300 font-bold">صدور سند انتقال اجرایی ثبتی</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-rose-400">
                    <Link href="/services/impounded-assets-auction" className="hover:underline">
                      خدمات مزایده اموال تملیکی
                    </Link>
                  </td>
                  <td className="p-3">سازمان جمع آوری و فروش اموال تملیکی</td>
                  <td className="p-3">سامانه ستاد ایران (بخش حراج تملیکی)</td>
                  <td className="p-3 text-slate-300">طبق آگهی و ضوابط سازمان</td>
                  <td className="p-3 text-slate-300 font-medium">سند رسمی خودرو یا کالای تملیکی</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-blue-400">حراج مزایده تقسیم ترکه</td>
                  <td className="p-3">دادگاه صلح / شعبه حقوقی جهت تقسیم ارث</td>
                  <td className="p-3">سامانه ستاد ایران</td>
                  <td className="p-3 text-slate-300">طبق مقررات و آگهی مربوط</td>
                  <td className="p-3 text-emerald-400 font-bold">انتقال سند و تقسیم وجوه میان وراث</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Section 7: Dangerous Mistakes */}
        <div id="critical-mistakes" className="bg-[#0D1424] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              ۷. اشتباهات خطرناک در مزایده دادگاه که باعث ضرر میلیاردی می شود
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-[#070B15] border border-rose-900/30 space-y-2">
              <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
                <AlertOctagon className="w-4 h-4 shrink-0" />
                <h4>تاخیر در پرداخت بهای باقی مانده طبق آگهی</h4>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                مهلت و ضمانت اجرای عدم پرداخت تابع آگهی و مقررات قابل اعمال است. ضبط سپرده موضوع ماده ۱۲۹ فقط در فرض خاص پرداخت بها به وعده توسط دادورز مطرح می شود؛ پیش از پیشنهاد، توان پرداخت را بررسی کنید.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#070B15] border border-rose-900/30 space-y-2">
              <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
                <AlertOctagon className="w-4 h-4 shrink-0" />
                <h4>عدم بررسی وضعیت تصرف و خلع ید ملک</h4>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                برخی املاک دارای مستاجر رسمی یا متصرف عدوانی هستند. اگر در پرونده دستور تخلیه صادر نشده باشد، خریدار باید جداگانه ماه ها در دادگاه برای خلع ید دادرسی کند.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#070B15] border border-rose-900/30 space-y-2">
              <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
                <AlertOctagon className="w-4 h-4 shrink-0" />
                <h4>خرید بدون استعلام بدهی شهرداری و دارایی</h4>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                بدهی های سنگین عوارض ساختمانی، پایان کار و جرایم ماده ۱۰۰ ممکن است در دفترخانه مانع تنظیم سند شود مگر آنکه در آگهی صراحتا تسویه آن از ثمن قید شده باشد.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#070B15] border border-rose-900/30 space-y-2">
              <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
                <AlertOctagon className="w-4 h-4 shrink-0" />
                <h4>غفلت از مهلت یک هفته ای شکایت و رأی وحدت رویه ۸۴۵</h4>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                محکوم علیه نباید فرصت طلایی شکایت یک هفته ای ماده ۱۴۲ را از دست بدهد. با این حال با استناد به رأی وحدت رویه ۸۴۵، امکان طرح دعوای حقوقی ابطال همچنان پابرجاست.
              </p>
            </div>
          </div>
        </div>

        {/* Section 8: 3-Tier Option Delineation */}
        <div className="p-6 rounded-3xl bg-gradient-to-r from-[#0C1222] via-[#0F172A] to-[#0C1222] border border-[#E5C158]/30 space-y-4">
          <div className="flex items-center gap-2 text-[#E5C158] font-bold text-sm">
            <CheckCircle2 className="w-5 h-5" />
            <span>تفکیک شفاف خدمات و گزینه های شما در خصوص مزایده های دادگستری</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300">
            <div className="p-4 rounded-xl bg-[#070B15] border border-slate-800 space-y-1">
              <h4 className="font-bold text-white">۱. آموزش حقوقی رایگان</h4>
              <p className="text-slate-400">
                مطالعه راهنماها و مقالات تخصصی پیرامون مواد ۱۱۴ تا ۱۴۷، کارشناسی دادگاه و نحوه کار سامانه ستاد در <Link href="/knowledge/government-auction-guide" className="text-[#E5C158] underline font-bold">راهنمای جامع مزایده دادگستری و سامانه ستاد</Link>.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#070B15] border border-slate-800 space-y-1">
              <h4 className="font-bold text-[#E5C158]">۲. تنظیم لایحه و پشتیبانی نگارش یار</h4>
              <p className="text-slate-400">
                تنظیم <Link href="/services/legal-brief" className="text-[#E5C158] underline font-bold">لایحه اعتراض یا ابطال مزایده</Link>، پیگیری استرداد تضمین و آماده سازی درخواست انتقال سند متناسب با مدارک و وضعیت پرونده.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#070B15] border border-slate-800 space-y-1">
              <h4 className="font-bold text-sky-400">۳. معرفی وکیل برای اعتراض به مزایده</h4>
              <p className="text-slate-400">
                برای دعاوی پیچیده ابطال سند انتقال، اعتراض ثالث اجرایی و دعاوی مستقل ابطال مزایده و سند انتقال اجرایی که نیاز به حضور وکیل در دادگاه دارند، از بخش <Link href="/lawyer-referral" className="text-[#E5C158] underline font-bold">معرفی وکیل برای اعتراض به مزایده</Link> اقدام نمایید.
              </p>
            </div>
          </div>
        </div>

        {/* Section 9: Dual Action Conversion CTA Box */}
        <div className="bg-gradient-to-r from-[#111827] via-[#0D1424] to-[#111827] border-2 border-[#E5C158]/50 rounded-3xl p-6 sm:p-8 text-center space-y-4 shadow-xl shadow-[#E5C158]/10">
          <h3 className="text-xl sm:text-2xl font-black text-white">
            قصد شرکت در مزایده را دارید یا به دنبال ابطال حراج غیرقانونی هستید؟
          </h3>
          <p className="text-slate-300 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed">
            از بررسی کارشناسی و ثبت پیشنهاد قیمت در سامانه ستاد تا تنظیم لوایح تخصصی استرداد سپرده یا ابطال مزایده، کارشناسان نگارش یار در کنار شما هستند.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/request?service=judiciary-auction"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#E5C158] to-[#D4AF37] text-[#070B15] font-black text-sm shadow-lg shadow-[#E5C158]/20 hover:scale-105 transition-all flex items-center justify-center gap-2"
            >
              <span>درخواست همراهی در ثبت نام و شرکت در مزایده</span>
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <Link
              href="/samples/auction-cancellation-objection"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 font-bold text-xs sm:text-sm hover:text-white transition-colors"
            >
              مشاهده نمونه لایحه ابطال مزایده
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
