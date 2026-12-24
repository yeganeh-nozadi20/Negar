import React from 'react';
import Link from 'next/link';
import { Container } from '@/components/ui/container';
import {
  FileText,
  Users,
  ClipboardList,
  FolderCheck,
  UserCheck,
  ShieldAlert,
  Scale,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';

export function InsolvencyGuideSection() {
  return (
    <section className="relative space-y-12">
      <Container>
        {/* Header Badge & Title */}
        <div className="text-center space-y-3 mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5C158]/10 border border-[#E5C158]/30 text-[#E5C158] text-xs font-bold">
            <Sparkles className="w-4 h-4" />
            <span>راهنمای جامع، کاربردی و قانونی اعسار</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white">
            راهنمای تخصصی دادخواست اعسار از پرداخت محکومبه و تقسیط بدهی
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed">
            بررسی مواد ۳، ۸ و ۱۱ قانون نحوه اجرای محکومیتهای مالی، صورت کامل اموال، مدارک مالی و شرایط قانونی اعسار و تقسیط؛ بدون وعده توقف خودکار جلب یا تضمین نتیجه.
          </p>
        </div>

        {/* Section 1: What is Insolvency */}
        <div id="what-is-insolvency" className="bg-[#0D1424] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E5C158]/10 border border-[#E5C158]/30 flex items-center justify-center text-[#E5C158]">
              <FileText className="w-5 h-5" />
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              ۱. اعسار از پرداخت محکومبه چیست و چگونه کار میکند؟
            </h3>
          </div>
          
          <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed text-justify">
            <p>
              در نظام حقوقی ایران و بر اساس <strong>ماده ۶ قانون نحوه اجرای محکومیتهای مالی</strong>، معسر کسی است که به دلیل نداشتن مال کافی یا دسترسی نداشتن به دارایی خود، توان پرداخت یکجای محکومیت مالی مدنی را ندارد. این راهنما بر محکومیت های مالی مدنی مانند وجه ناشی از قرارداد، چک یا سفته پس از صدور حکم تمرکز دارد؛ جزای نقدی کیفری، مهریه و دیه باید بر اساس مقررات و صفحات تخصصی خود بررسی شوند.
            </p>
            <p>
              پس از ابلاغ اجرائیه، اگر محکوم علیه حداکثر تا ۳۰ روز دعوای اعسار خود را اقامه کند و <strong>صورت کامل همه اموال موضوع ماده ۸</strong> را همراه آن ارائه دهد، طبق ماده ۳ تا تعیین تکلیف دعوا حبس نمی شود؛ مگر اینکه دعوا مسترد یا به موجب حکم قطعی رد شود. این اثر قانونی را نباید به معنای توقف همه عملیات اجرایی یا تضمین نتیجه دعوا دانست.
            </p>
            <div className="p-4 rounded-xl bg-[#070B15] border border-amber-500/20 text-amber-200 text-xs sm:text-sm leading-relaxed">
              <strong>نکته کلیدی:</strong> اعسار به معنای بخشیده شدن یا ساقط شدن بدهی نیست؛ بلکه دادگاه بدهی را متناسب با درآمد و وسع مالی واقعی شما بهصورت <strong>پیشپرداخت اولیه سبک</strong> و <strong>اقساط ماهانه منظم</strong> تقسیط مینماید.
            </div>
          </div>
        </div>

        {/* Section 2: Who can file */}
        <div id="who-can-file" className="bg-[#0D1424] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E5C158]/10 border border-[#E5C158]/30 flex items-center justify-center text-[#E5C158]">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              ۲. چه کسانی میتوانند درخواست اعسار از محکومبه بدهند؟
            </h3>
          </div>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            این راهنما به مسیر اعسار از محکومیت های مالی مدنی اختصاص دارد. نوع شخصیت و وضعیت تجاری محکوم علیه می تواند در انتخاب مسیر قانونی موثر باشد و در پرونده های اشخاص تاجر یا حقوقی باید مقررات مربوط جداگانه بررسی شود:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
              <div className="flex items-center gap-2 text-[#E5C158] font-bold text-sm">
                <CheckCircle2 className="w-4 h-4" />
                <h4>محکومان به پرداخت وجه و دیون قراردادی</h4>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                اشخاصی که پس از صدور حکم مدنی بابت دین قراردادی، مطالبه وجه یا تعهد مالی، توان پرداخت یکجای محکوم به را ندارند.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
              <div className="flex items-center gap-2 text-[#E5C158] font-bold text-sm">
                <CheckCircle2 className="w-4 h-4" />
                <h4>بدهکاران چک صیادی، سفته و فاکتور</h4>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                افرادی که به دلیل نوسانات اقتصادی و رکود کسبوکار، چک برگشتی یا بدهی قراردادی دارند و حکم قطعی علیهشان صادر شده است.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
              <div className="flex items-center gap-2 text-[#E5C158] font-bold text-sm">
                <CheckCircle2 className="w-4 h-4" />
                <h4>محکومان به پرداخت خسارت یا وجه در حکم مدنی</h4>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                اشخاصی که در دعوای مدنی به پرداخت وجه یا خسارت محکوم شده اند و برای اثبات وضعیت مالی و درخواست مهلت یا اقساط به مدارک منظم نیاز دارند.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
              <div className="flex items-center gap-2 text-[#E5C158] font-bold text-sm">
                <CheckCircle2 className="w-4 h-4" />
                <h4>متقاضیان تعدیل اقساط پیشین</h4>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                اشخاصی که قبلاً حکم اعسار گرفتهاند اما به دلیل تورم سنگین، بیماری، اخراج یا کاهش درآمد، قادر به پرداخت اقساط قبلی نیستند (ماده ۱۱).
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-red-950/30 border border-red-800/40 text-red-300 text-xs sm:text-sm leading-relaxed">
            <strong>توجه به وضعیت تجاری و شخصیت حقوقی:</strong> در پرونده های مرتبط با تاجر یا شخص حقوقی، قابلیت استفاده از مسیر اعسار و مقررات ورشکستگی باید بر اساس نوع شخصیت و قوانین مربوط جداگانه بررسی شود. این صفحه نباید ماده ۱۵ را به عنوان منع همگانی اعسار برای همه شرکت ها معرفی کند.
          </div>
        </div>

        {/* Section 3: Process of Filing */}
        <div id="filing-process" className="bg-[#0D1424] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E5C158]/10 border border-[#E5C158]/30 flex items-center justify-center text-[#E5C158]">
              <ClipboardList className="w-5 h-5" />
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              ۳. مراحل گامبهگام ثبت دادخواست اعسار
            </h3>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#070B15] border border-slate-800">
              <span className="w-8 h-8 rounded-full bg-[#E5C158] text-[#070B15] font-black text-sm flex items-center justify-center shrink-0 mt-0.5">
                ۱
              </span>
              <div className="space-y-1">
                <h4 className="text-base font-bold text-white">دریافت ابلاغیه اجرائیه و محاسبه مهلت ۳۰ روزه</h4>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  مهلت ۳۰ روزه از تاریخ ابلاغ اجرائیه محاسبه می شود. برای اثر مقرر در ماده ۳، دعوای اعسار باید در این مهلت همراه با صورت کامل اموال موضوع ماده ۸ اقامه شود و دعوا نیز مسترد یا به موجب حکم قطعی رد نشده باشد.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#070B15] border border-slate-800">
              <span className="w-8 h-8 rounded-full bg-[#E5C158] text-[#070B15] font-black text-sm flex items-center justify-center shrink-0 mt-0.5">
                ۲
              </span>
              <div className="space-y-1">
                <h4 className="text-base font-bold text-white">تنظیم دقیق صورت کلیه داراییها (ماده ۸ قانون)</h4>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  فهرست کامل اموال منقول و غیرمنقول، حساب ها، وجوه، دارایی نزد اشخاص ثالث، مطالبات و نقل و انتقالات و تغییرات اموال در یک سال پیش از اقامه دعوا طبق ماده ۸ آماده و ضمیمه شود.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#070B15] border border-slate-800">
              <span className="w-8 h-8 rounded-full bg-[#E5C158] text-[#070B15] font-black text-sm flex items-center justify-center shrink-0 mt-0.5">
                ۳
              </span>
              <div className="space-y-1">
                <h4 className="text-base font-bold text-white">تنظیم استشهادیه کتبی شهود و اخذ امضا</h4>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  اگر اثبات اعسار بر شهادت استوار است، شهادت نامه کتبی حداقل دو شاهد مطلع با ذکر شغل، درآمد، مدت آشنایی و منشا اطلاع مطابق مواد ۸ و ۹ تنظیم شود؛ در غیر این فرض، نوع دلیل باید جداگانه ارزیابی شود.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#070B15] border border-slate-800">
              <span className="w-8 h-8 rounded-full bg-[#E5C158] text-[#070B15] font-black text-sm flex items-center justify-center shrink-0 mt-0.5">
                ۴
              </span>
              <div className="space-y-1">
                <h4 className="text-base font-bold text-white">ثبت در دفتر خدمات الکترونیک قضایی و ارجاع به دادگاه صادرکننده رأی</h4>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  دادخواست و صورت اموال از مسیر قانونی ثبت و گواهی ثبت به واحد اجرای احکام ارائه شود تا در پرونده اجرایی درج و آثار قانونی آن توسط مرجع صالح بررسی شود. صرف ثبت یا سفارش تنظیم سند، توقف خودکار جلب را تضمین نمی کند.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Section 4: Required Documents */}
        <div id="required-documents" className="bg-[#0D1424] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E5C158]/10 border border-[#E5C158]/30 flex items-center justify-center text-[#E5C158]">
              <FolderCheck className="w-5 h-5" />
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              ۴. مدارک لازم برای دادخواست اعسار و تقسیط
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
              <h4 className="text-sm font-bold text-[#E5C158]">۱. مدارک قضایی و هویتی</h4>
              <ul className="text-xs sm:text-sm text-slate-400 space-y-1.5 list-disc list-inside">
                <li>تصویر دادنامه قطعی دادگاه بدوی و تجدیدنظر</li>
                <li>برگ ابلاغیه اجرائیه دادگاه و شماره پرونده اجرایی</li>
                <li>کارت ملی و مشخصات حساب کاربری ثنا</li>
              </ul>
            </div>

            <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
              <h4 className="text-sm font-bold text-[#E5C158]">۲. اسناد مالی ماده ۸</h4>
              <ul className="text-xs sm:text-sm text-slate-400 space-y-1.5 list-disc list-inside">
                <li>فهرست کامل حسابهای بانکی و گردش مالی اخیر</li>
                <li>فیش حقوقی، حکم کارگزینی یا قرارداد کارگری</li>
                <li>لیست نقلوانتقالات اموال در ۱ سال گذشته</li>
              </ul>
            </div>

            <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
              <h4 className="text-sm font-bold text-[#E5C158]">۳. استشهادیه شهود</h4>
              <ul className="text-xs sm:text-sm text-slate-400 space-y-1.5 list-disc list-inside">
                <li>در صورت استفاده از شهادت برای اثبات اعسار: شهادت نامه کتبی حداقل دو شاهد مطلع</li>
                <li>کپی کارت ملی و نشانی دقیق شهود</li>
                <li>درج صریح شغل و درآمد تخمینی متقاضی</li>
              </ul>
            </div>

            <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
              <h4 className="text-sm font-bold text-[#E5C158]">۴. اسناد هزینههای ضروری معیشت</h4>
              <ul className="text-xs sm:text-sm text-slate-400 space-y-1.5 list-disc list-inside">
                <li>اجارهنامه مسکن و رسید پرداخت اجارهبها</li>
                <li>مدارک بیماری خاص یا هزینههای درمانی تحت تکفل</li>
                <li>تعداد افراد تحت تکفل مندرج در شناسنامه</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Section 5: Witness Role */}
        <div id="witness-role" className="bg-[#0D1424] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E5C158]/10 border border-[#E5C158]/30 flex items-center justify-center text-[#E5C158]">
              <UserCheck className="w-5 h-5" />
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              ۵. نقش و شرایط شاهد در پرونده اعسار
            </h3>
          </div>

          <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed text-justify">
            <p>
              بر اساس <strong>ماده ۸ قانون نحوه اجرای محکومیتهای مالی</strong>، در مواردی که بار اثبات اعسار بر عهده مدیون است یا سابقه ملائت او ثابت شده و او برای اثبات ادعای خود به شهادت استناد می کند، شهادت نامه کتبی حداقل دو شاهد مطلع لازم است. <strong>ماده ۹</strong> جزئیات اطلاعات شهود، از جمله مشخصات، شغل، مدت آشنایی و منشا اطلاع را بیان می کند. بنابراین شهادت نامه در همه پرونده ها الزام یکسان ندارد.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-3.5 rounded-xl bg-[#070B15] border border-slate-800 text-center space-y-1">
                <span className="text-[#E5C158] font-bold text-xs">تعداد شهود</span>
                <p className="text-white font-bold text-sm">حداقل ۲ شاهد در فرض استناد به شهادت</p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#070B15] border border-slate-800 text-center space-y-1">
                <span className="text-[#E5C158] font-bold text-xs">منشأ آگاهی</span>
                <p className="text-white font-bold text-sm">شناخت از معیشت و شغل</p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#070B15] border border-slate-800 text-center space-y-1">
                <span className="text-[#E5C158] font-bold text-xs">حضور در دادگاه</span>
                <p className="text-white font-bold text-sm">در صورت احضار قاضی</p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 pt-2">
              <strong>هشدار قانونی:</strong> شهادت دروغین در دادگاه جرم بوده و در صورت اثبات، علاوه بر رد دادخواست اعسار، مجازات حبس برای شاهد و مدعی به همراه دارد. استشهادیه تنظیمی نگارش یار دقیقاً بر اساس مستندات واقعی شما تنظیم میشود تا ریسک تعارض برطرف گردد.
            </p>
          </div>
        </div>

        {/* Section 6: Insolvency after Arrest Warrant */}
        <div id="insolvency-after-arrest" className="bg-[#0D1424] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              ۶. آیا بعد از صدور حکم جلب یا بازداشت، امکان اعسار وجود دارد؟
            </h3>
          </div>

          <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed text-justify">
            <p>
              <strong>پاسخ: امکان طرح دعوای اعسار از بین نمی رود.</strong> حتی پس از سپری شدن مهلت ۳۰ روزه یا صدور دستور جلب نیز می توان با رعایت مقررات دعوای اعسار را مطرح کرد؛ اما آثار ماده ۳ در داخل و خارج از مهلت متفاوت است و ثبت دعوا به تنهایی به معنای آزادی فوری نیست:
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-300 list-disc list-inside">
              <li>
                <strong>ثبت در مهلت ۳۰ روزه:</strong> اگر دعوای اعسار همراه با صورت کامل اموال موضوع ماده ۸ اقامه شده و دعوا مسترد یا قطعا رد نشده باشد، محکوم علیه طبق ماده ۳ تا تعیین تکلیف دعوا حبس نمی شود.
              </li>
              <li>
                <strong>ثبت پس از مهلت ۳۰ روزه:</strong> اگر محکوم له آزادی بدون تامین را نپذیرد، ارائه کفیل یا وثیقه معتبر و معادل محکوم به به تشخیص دادگاه می تواند تا روشن شدن وضعیت اعسار مبنای خودداری از حبس یا آزادی محکوم علیه باشد. پذیرش تامین با مرجع قضایی است.
              </li>
              <li>
                <strong>اقدام از داخل زندان:</strong> محکوم علیه می تواند از مسیرهای قانونی و با کمک وکیل یا مددکاری زندان دادخواست اعسار را ثبت کند؛ اما آزادی یا زمان رسیدگی به تامین، وضعیت پرونده و تصمیم دادگاه وابسته است و تضمین فوری وجود ندارد.
              </li>
            </ul>
          </div>
        </div>

        {/* Section 7: Difference between Insolvency and Installment */}
        <div id="insolvency-vs-installment" className="bg-[#0D1424] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E5C158]/10 border border-[#E5C158]/30 flex items-center justify-center text-[#E5C158]">
              <Scale className="w-5 h-5" />
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              ۷. تفاوت اعسار مطلق و تقسیط محکومبه چیست؟
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-right text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-[#E5C158] font-bold">
                  <th className="p-3">شاخص مقایسه</th>
                  <th className="p-3">اعسار مطلق</th>
                  <th className="p-3">تقسیط بدهی (اعسار نسبی)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                <tr>
                  <td className="p-3 font-bold text-white">وضعیت مالی</td>
                  <td className="p-3">فرد هیچگونه درآمد، مال یا امکان پرداختی ندارد.</td>
                  <td className="p-3">فرد درآمد اندک ماهانه یا فیش حقوقی دارد اما توان پرداخت یکجا ندارد.</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-white">تصمیم دادگاه</td>
                  <td className="p-3">مهلت کامل تا زمان توانمند شدن مالی (استطاعت).</td>
                  <td className="p-3">تعیین پیشپرداخت اولیه منصفانه + اقساط ماهانه منظم.</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-white">کاربرد رایج</td>
                  <td className="p-3">هزینه دادرسی یا بدهکاران با بیماری حاد و بیکار.</td>
                  <td className="p-3">محکومیت های مالی مدنی ناشی از وجه قراردادی، چک یا سفته پس از صدور حکم.</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-white">تأثیر بر جلب</td>
                  <td className="p-3">عدم حبس تا تعیین تکلیف دعوا، فقط با رعایت مهلت ۳۰ روزه، صورت کامل اموال و استثناهای ماده ۳.</td>
                  <td className="p-3">تعیین مهلت یا اقساط با تصمیم دادگاه؛ اجرا و آثار عدم پرداخت تابع مفاد رای و قانون است.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Clear Boundary Notice: Information vs Service vs Lawyer */}
        <div className="p-6 rounded-3xl bg-gradient-to-r from-[#0C1222] via-[#0F172A] to-[#0C1222] border border-[#E5C158]/30 space-y-4">
          <div className="flex items-center gap-2 text-[#E5C158] font-bold text-sm">
            <CheckCircle2 className="w-5 h-5" />
            <span>تفکیک شفاف مسئولیتها در سامانه نگارش یار</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300">
            <div className="p-4 rounded-xl bg-[#070B15] border border-slate-800 space-y-1">
              <h4 className="font-bold text-white">۱. محتوای حقوقی و آگاهیبخش</h4>
              <p className="text-slate-400">
                اطلاعات فوق صرفاً جهت افزایش دانش قانونی و تشریح رویه دادگاهها بر اساس قوانین جاری کشور است.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#070B15] border border-slate-800 space-y-1">
              <h4 className="font-bold text-[#E5C158]">۲. خدمت تنظیم تخصصی اسناد</h4>
              <p className="text-slate-400">
                نگارش یار متن دادخواست اعسار مدنی و صورت اموال موضوع ماده ۸ را بر اساس اطلاعات واقعی پرونده تنظیم می کند؛ شهادت نامه نیز فقط در مواردی تهیه می شود که دلیل اثبات اعسار، شهادت شهود باشد.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#070B15] border border-slate-800 space-y-1">
              <h4 className="font-bold text-sky-400">۳. معرفی وکیل منصف</h4>
              <p className="text-slate-400">
                اگر نیاز به وکیل دادگستری برای حضور در جلسات رسیدگی و دفاع حضوری دارید، صفحه <Link href="/lawyer-referral" className="text-[#E5C158] underline font-bold">معرفی وکیل منصف</Link> را ببینید.
              </p>
            </div>
          </div>
        </div>

        {/* Action Conversion Box */}
        <div className="bg-gradient-to-r from-[#111827] via-[#0D1424] to-[#111827] border-2 border-[#E5C158]/50 rounded-3xl p-6 sm:p-8 text-center space-y-4 shadow-xl shadow-[#E5C158]/10">
          <h3 className="text-xl sm:text-2xl font-black text-white">
            برای تنظیم دادخواست اعسار از محکوم به مدنی به متن متناسب نیاز دارید؟
          </h3>
          <p className="text-slate-300 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed">
            دادنامه، اجراییه، صورت کامل اموال و مدارک درآمد و هزینه های ضروری را ارسال کنید تا متن دادخواست متناسب با وضعیت واقعی پرونده آماده شود. آثار ماده ۳ و امکان آزادی یا تقسیط در صلاحیت مرجع قضایی است و سفارش تنظیم سند نتیجه را تضمین نمی کند.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/request?service=insolvency-from-judgment"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#E5C158] to-[#D4AF37] text-[#070B15] font-black text-sm shadow-lg shadow-[#E5C158]/20 hover:scale-105 transition-all flex items-center justify-center gap-2"
            >
              <span>تنظیم دادخواست اعسار متناسب با شرایط پرونده</span>
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <Link
              href="/samples/insolvency"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 font-bold text-xs sm:text-sm hover:text-white transition-colors"
            >
              مشاهده نمونه دادخواست اعسار
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
