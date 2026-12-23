'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Sparkles,
  FileCheck2,
  CheckCircle2,
  AlertOctagon,
  Check,
  ShieldCheck,
  AlertTriangle,
  Car,
  Home,
  Clock,
  Calculator,
  FileText,
  Gavel,
  RefreshCw,
  X,
} from 'lucide-react';
import {
  toEnglishDigits,
  formatDigitString,
  numberToPersianWords,
} from '@/lib/calculators/legal-formulas';

interface DecisionResult {
  title: string;
  badge: string;
  badgeColor: string;
  statusSummary: string;
  legalArticle: string;
  deadlineNotice: string;
  immediateAction: string;
  recommendedPath: string;
  requiredDocuments: string[];
  criticalWarning: string;
  serviceLink: {
    title: string;
    href: string;
    badge: string;
  };
  sampleLink?: {
    title: string;
    href: string;
    badge: string;
  };
}

type UserRoleType =
  | 'car-buyer'
  | 'property-buyer'
  | 'auction-winner'
  | 'refund-seeker'
  | 'auction-objector';

export function GovernmentAuctionGuideSection() {
  // 1. Role / Scenario State
  const [selectedRole, setSelectedRole] = useState<UserRoleType>('car-buyer');

  // 2. Interactive Pre-bid Checklist State
  const [checkedItems, setCheckedItems] = useState<{ [key: string]: boolean }>({
    item1: false,
    item2: false,
    item3: false,
    item4: false,
    item5: false,
    item6: false,
    item7: false,
  });

  // 3. Simple Calculator State
  const [bidAmountInput, setBidAmountInput] = useState<string>('500000000');

  const toggleCheckItem = (key: string) => {
    setCheckedItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const totalChecked = Object.values(checkedItems).filter(Boolean).length;
  const readinessPercent = Math.round((totalChecked / 7) * 100);

  // Financial calculations
  const parsedAmount =
    parseInt(toEnglishDigits(bidAmountInput).replace(/\D/g, ''), 10) || 0;
  const deposit10Percent = Math.round(parsedAmount * 0.1);
  const remaining90Percent = parsedAmount - deposit10Percent;
  // هزینه های جانبی احتمالی انتقال سند، دفترخانه یا تعویض پلاک (تخمینی ۲ تا ۳ درصد طبق شرایط آگهی)
  const estimatedTransferFees = Math.round(parsedAmount * 0.025);

  const formatNumber = (num: number) => {
    return num.toLocaleString('fa-IR');
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawVal = toEnglishDigits(e.target.value).replace(/\D/g, '');
    setBidAmountInput(rawVal);
  };

  const getRoleRecommendation = (): DecisionResult => {
    switch (selectedRole) {
      case 'car-buyer':
        return {
          title: 'راهنمای اختصاصی خرید خودرو از مزایده دادگاه و اجرای احکام',
          badge: 'خرید خودرو توقیفی',
          badgeColor: 'bg-amber-500/10 text-[#E5C158] border-[#E5C158]/30',
          statusSummary:
            'خودروهای توقیفی ناشی از پرونده های اجرایی در پارکینگ نگهداری می شوند. سامانه و مرجع برگزارکننده باید از آگهی همان مزایده احراز شود. مزایده های سازمان اموال تملیکی مسیر و شرایط مستقل خود را دارند.',
          legalArticle: 'مواد ۱۱۴ الی ۱۲۹ قانون اجرای احکام مدنی',
          deadlineNotice: 'حق بازدید در پنج روز پیش از فروش طبق ماده ۱۲۶؛ بازدید الزام عمومی نیست',
          immediateAction:
            'در صورت نیاز و امکان و با هماهنگی مرجع مسئول، از حق بازدید موضوع ماده ۱۲۶ در پنج روز پیش از فروش استفاده کنید و مشخصات قابل مشاهده را با آگهی تطبیق دهید.',
          recommendedPath:
            'بررسی مدارک، الزامات احراز هویت، نوع و مبلغ تضمین و روش ثبت پیشنهاد طبق آگهی و سامانه مربوط.',
          requiredDocuments: [
            'مدارک هویتی و اطلاعات کاربری مورد نیاز طبق آگهی و سامانه مربوط',
            'گواهی یا ابزار امضای الکترونیک در صورت الزام آگهی و سامانه',
            'رسید تودیع تضمین با مبلغ و شناسه اعلام شده در آگهی',
            'مدارک شناسایی معتبر (کارت ملی و شناسنامه)',
          ],
          criticalWarning:
            'هزینه پارکینگ توقیفی، خلافی انباشته و عوارض شهرداری ممکن است طبق شرایط آگهی بر عهده خریدار باشد؛ حتماً قبل از ثبت قیمت این مبالغ را از اجرای احکام استعلام کنید.',
          serviceLink: {
            title: 'سفارش ثبت نام و پیشنهاد قیمت در مزایده ستاد',
            href: '/services/judiciary-auction',
            badge: 'مزایده قضایی',
          },
          sampleLink: {
            title: 'نمونه درخواست صدور دستور تعویض پلاک و انتقال سند',
            href: '/samples/auction-deed-transfer-request',
            badge: 'نمونه درخواست',
          },
        };

      case 'property-buyer':
        return {
          title: 'راهنمای بررسی ریسک و خرید ملک از مزایده دادگستری',
          badge: 'خرید ملک و آپارتمان توقیفی',
          badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
          statusSummary:
            'املاک توقیفی توسط کارشناس رسمی دادگستری ارزیابی می شوند. پس از احراز صحت جریان مزایده، دستور انتقال طبق ماده ۱۴۳ صادر می شود و در صورت امتناع مالک، نماینده دادگاه مطابق ماده ۱۴۵ سند را امضا می کند.',
          legalArticle: 'مواد ۱۳۷ الی ۱۴۵ قانون اجرای احکام مدنی (به ویژه ماده ۱۴۳)',
          deadlineNotice: 'مهلت مندرج در آگهی و مقررات قابل اعمال؛ ماده ۱۲۹ فقط در فرض پرداخت بها به وعده',
          immediateAction:
            'پیش از مزایده حتما وضعیت تصرف ملک را بررسی کنید. دادگاه سند را منتقل می کند اما اگر ملک در تصرف شخص ثالث یا مستاجر باشد، تخلیه آن نیازمند فرآیند قضایی جداگانه است.',
          recommendedPath:
            'بررسی گزارش کارشناسی ثبتی، استعلام بدهی عوارض شهرداری و پایان کار، شرکت در حراج آنلاین و پرداخت ثمن در موعد مقرر.',
          requiredDocuments: [
            'گواهی امضای الکترونیکی ثبت شده در ستاد ایران',
            'رسید تضمین طبق مبلغ و روش اعلام شده در آگهی',
            'شناسه پرونده اجرای احکام و شماره بایگانی شعبه',
            'تصویر گزارش ارزیابی کارشناس رسمی دادگستری',
          ],
          criticalWarning:
            'در صورت مسکونی بودن و حضور متصرف، اگر در آگهی تصریح به تخلیه نشده باشد، تحویل کلید و خلع ید به عهده برنده است که ممکن است چند ماه زمان ببرد.',
          serviceLink: {
            title: 'خدمات شرکت در مزایده املاک دادگستری',
            href: '/services/judiciary-auction',
            badge: 'مزایده قضایی',
          },
          sampleLink: {
            title: 'نمونه لایحه درخواست انتقال سند رسمی ملک مزایده ای',
            href: '/samples/auction-deed-transfer-request',
            badge: 'دستور انتقال سند',
          },
        };

      case 'auction-winner':
        return {
          title: 'اقدامات حیاتی برنده مزایده: تسویه باقیمانده ثمن و انتقال سند',
          badge: 'برنده مزایده و حفظ سپرده',
          badgeColor: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
          statusSummary:
            'برنده مزایده باید تعهدات مالی را طبق آگهی و مقررات مربوط انجام دهد. سقف یک ماه و سپرده ده درصدی ماده ۱۲۹ فقط در فرضی اعمال می شود که دادورز پرداخت بهای مال را به وعده قرار داده باشد.',
          legalArticle: 'مواد ۱۲۸، ۱۲۹ و ۱۴۳ قانون اجرای احکام مدنی',
          deadlineNotice: 'مهلت مندرج در آگهی و مقررات قابل اعمال؛ ماده ۱۲۹ در فرض خاص پرداخت بها به وعده',
          immediateAction:
            'بلافاصله فیش واریزی باقیمانده ثمن را به همراه لایحه اعلام تسویه به شعبه اجرای احکام تسلیم و صدور دستور انتقال سند رسمی پس از احراز صحت مزایده را از دادگاه پیگیری نمایید.',
          recommendedPath:
            'پرداخت طبق آگهی، احراز صحت مزایده و صدور دستور انتقال طبق ماده ۱۴۳؛ امضای نماینده دادگاه در صورت امتناع مالک مطابق ماده ۱۴۵.',
          requiredDocuments: [
            'رسید تضمین طبق آگهی و رسید پرداخت بقیه بها در صورت انجام پرداخت',
            'برگه پرینت اعلام برنده سامانه ستاد ایران',
            'لایحه اعلام تسویه کامل ثمن و تقاضای صدور دستور انتقال سند رسمی',
            'مشخصات دقیق دفترخانه اسناد رسمی جهت تنظیم سند',
          ],
          criticalWarning:
            'در فرض مشمول ماده ۱۲۹، اگر دادورز پرداخت بها را به وعده قرار داده باشد و برنده در مهلت مقرر بقیه بها را نپردازد، سپرده پس از کسر هزینه های مزایده به نفع دولت ضبط و مزایده تجدید می شود.',
          serviceLink: {
            title: 'تنظیم لایحه تسویه و درخواست انتقال قطعی سند',
            href: '/services/legal-brief',
            badge: 'تنظیم لایحه رسمی',
          },
          sampleLink: {
            title: 'نمونه درخواست صدور دستور انتقال سند رسمی به نام برنده',
            href: '/samples/auction-deed-transfer-request',
            badge: 'انتقال سند رسمی',
          },
        };

      case 'refund-seeker':
        return {
          title: 'پیگیری استرداد تضمین مزایده برای شرکت کنندگان غیر برنده',
          badge: 'استرداد تضمین مزایده',
          badgeColor: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
          statusSummary:
            'زمان و شیوه آزادسازی تضمین شرکت کنندگانی که برنده نشده اند تابع آگهی و ضوابط مالی سامانه یا مرجع برگزارکننده است؛ استرداد بدون کسری یا در زمان ثابت قابل تضمین نیست.',
          legalArticle: 'دستورالعمل تضامین قوه قضاییه و ضوابط سامانه ستاد ایران',
          deadlineNotice: 'طبق آگهی و ضوابط مالی مرجع برگزارکننده',
          immediateAction:
            'وضعیت تضمین و مسیر آزادسازی را در سامانه یا از مرجع برگزارکننده پیگیری کنید؛ اگر در مهلت مورد انتظار آگهی تعیین تکلیف نشد، با شناسه مزایده و رسید پرداخت درخواست کتبی ثبت کنید.',
          recommendedPath:
            'بررسی شماره شبای بانکی در سامانه ستاد و ثنا یا ارائه فیش واریزی به واحد حسابداری اجرای احکام جهت استرداد سیستمی وجه.',
          requiredDocuments: [
            'رسید پرداخت الکترونیک تضمین با شماره پیگیری بانکی',
            'تصویر صفحه اعلام نتایج سامانه ستاد مبنی بر عدم برنده شدن',
            'شماره شبا بانکی به نام دقیق شرکت کننده',
            'درخواست کتبی استرداد سپرده خطاب به رئیس اجرای احکام در صورت نیاز',
          ],
          criticalWarning:
            'شماره شبای اعلامی و مالکیت حساب باید با ضوابط سامانه و مرجع برگزارکننده تطبیق داشته باشد؛ شرایط استرداد را از آگهی و مرجع مربوط احراز کنید.',
          serviceLink: {
            title: 'تنظیم درخواست کتبی استرداد سپرده به اجرای احکام',
            href: '/services/legal-brief',
            badge: 'خدمات لایحه',
          },
          sampleLink: {
            title: 'نمونه متن درخواست استرداد ۱۰ درصد سپرده مزایده',
            href: '/samples/auction-deposit-refund-request',
            badge: 'نمونه رایگان',
          },
        };

      case 'auction-objector':
        return {
          title: 'نحوه شکایت و اعتراض به مزایده و تقاضای ابطال آن',
          badge: 'اعتراض و ابطال مزایده',
          badgeColor: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
          statusSummary:
            'اشخاص ذی نفع در صورت تخلف دادورز از مقررات مزایده، نقض مهلت ها یا ارزیابی غیرواقعی می توانند شکایت کنند و با استناد به جهات قانونی بطلان مزایده موضوع ماده ۱۳۶، ابطال مزایده را از دادگاه بخواهند.',
          legalArticle: 'مواد ۱۳۶، ۱۴۲، ۱۴۶ و ۱۴۷ قانون اجرای احکام مدنی',
          deadlineNotice: 'مهلت ۱ هفته از تاریخ وقوع بر اساس ماده ۱۴۲',
          immediateAction:
            'پیش از تایید صحت مزایده توسط دادگاه و صدور دستور انتقال سند رسمی، لایحه شکایت مستند به مواد قانونی را تقدیم دادگاه نمایید تا از صدور دستور انتقال سند خودداری شود.',
          recommendedPath:
            'اگر ادعای حق یا مالکیت از سوی ثالث است: ثبت دعوای اعتراض ثالث اجرایی (مواد ۱۴۶ و ۱۴۷). اگر تشریفات مزایده نقض شده است: ثبت شکایت از عملیات اجرایی (ماده ۱۴۲).',
          requiredDocuments: [
            'گزارش آگهی مزایده و مستندات نشان دهنده نقض تشریفات مقرر در ماده ۱۳۶',
            'مستندات مالکیت رسمی یا دلایل معتبر شخص ثالث در دعوای اعتراض ثالث',
            'نظریه کارشناسی اولیه و مستندات مربوط به تغییر محسوس ارزش مال یا فاصله زمانی تا برگزاری مزایده',
            'لایحه حقوقی مستدل خطاب به دادگاه صادرکننده اجرائیه',
          ],
          criticalWarning:
            'طبق ماده ۱۴۲ مهلت شکایت یک هفته است؛ دادگاه تا رسیدگی به شکایت دستور انتقال سند نمی دهد. همچنین به موجب رأی وحدت رویه شماره ۸۴۵ دیوان عالی کشور، حتی در صورت تایید صحت مزایده و صدور سند رسمی، اقامه دعوای مستقل ابطال مزایده و سند انتقال در دادگاه صلاحیت دار مسموع است.',
          serviceLink: {
            title: 'تنظیم فوری لایحه تخصصی ابطال مزایده دادگاه',
            href: '/services/legal-brief',
            badge: 'تنظیم تخصصی لایحه',
          },
          sampleLink: {
            title: 'نمونه لایحه اعتراض به مزایده و تقاضای ابطال آن',
            href: '/samples/auction-cancellation-objection',
            badge: 'نمونه لایحه ابطال',
          },
        };
    }
  };

  const rec = getRoleRecommendation();

  return (
    <div id="government-auction-interactive-suite" className="space-y-10 my-8">
      {/* ---------------------------------------------------- */}
      {/* 1. INTERACTIVE DECISION & ACTION WIZARD */}
      {/* ---------------------------------------------------- */}
      <div className="p-6 md:p-8 rounded-3xl bg-[#0C1222] border-2 border-[#E5C158]/40 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#E5C158]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-5">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-[#E5C158]/10 text-[#E5C158] shrink-0">
                <Gavel className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-black text-white">
                  سامانه هوشمند هدایت و اقدام در مزایده دادگاه
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  نقش یا موقعیت پرونده خود را انتخاب کنید تا نقشه راه و مواد قانونی منطبق با شما نمایش داده شود.
                </p>
              </div>
            </div>
            <span className="self-start sm:self-auto text-[11px] px-3 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
              مطابق قانون اجرای احکام مدنی
            </span>
          </div>

          {/* Role selector tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            <button
              id="role-btn-car"
              onClick={() => setSelectedRole('car-buyer')}
              className={`p-3 rounded-xl border text-right transition-all flex flex-col justify-between gap-2 min-h-[76px] ${
                selectedRole === 'car-buyer'
                  ? 'bg-[#E5C158]/15 border-[#E5C158] text-[#E5C158] shadow-lg shadow-[#E5C158]/10'
                  : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-900'
              }`}
            >
              <div className="flex items-center justify-between">
                <Car className="w-4 h-4" />
                {selectedRole === 'car-buyer' && <Check className="w-3.5 h-3.5" />}
              </div>
              <span className="text-xs font-bold leading-tight">خرید خودرو توقیفی</span>
            </button>

            <button
              id="role-btn-property"
              onClick={() => setSelectedRole('property-buyer')}
              className={`p-3 rounded-xl border text-right transition-all flex flex-col justify-between gap-2 min-h-[76px] ${
                selectedRole === 'property-buyer'
                  ? 'bg-[#E5C158]/15 border-[#E5C158] text-[#E5C158] shadow-lg shadow-[#E5C158]/10'
                  : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-900'
              }`}
            >
              <div className="flex items-center justify-between">
                <Home className="w-4 h-4" />
                {selectedRole === 'property-buyer' && <Check className="w-3.5 h-3.5" />}
              </div>
              <span className="text-xs font-bold leading-tight">خرید ملک و آپارتمان</span>
            </button>

            <button
              id="role-btn-winner"
              onClick={() => setSelectedRole('auction-winner')}
              className={`p-3 rounded-xl border text-right transition-all flex flex-col justify-between gap-2 min-h-[76px] ${
                selectedRole === 'auction-winner'
                  ? 'bg-[#E5C158]/15 border-[#E5C158] text-[#E5C158] shadow-lg shadow-[#E5C158]/10'
                  : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-900'
              }`}
            >
              <div className="flex items-center justify-between">
                <ShieldCheck className="w-4 h-4" />
                {selectedRole === 'auction-winner' && <Check className="w-3.5 h-3.5" />}
              </div>
              <span className="text-xs font-bold leading-tight">برنده مزایده و تسویه</span>
            </button>

            <button
              id="role-btn-refund"
              onClick={() => setSelectedRole('refund-seeker')}
              className={`p-3 rounded-xl border text-right transition-all flex flex-col justify-between gap-2 min-h-[76px] ${
                selectedRole === 'refund-seeker'
                  ? 'bg-[#E5C158]/15 border-[#E5C158] text-[#E5C158] shadow-lg shadow-[#E5C158]/10'
                  : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-900'
              }`}
            >
              <div className="flex items-center justify-between">
                <RefreshCw className="w-4 h-4" />
                {selectedRole === 'refund-seeker' && <Check className="w-3.5 h-3.5" />}
              </div>
              <span className="text-xs font-bold leading-tight">پیگیری استرداد تضمین</span>
            </button>

            <button
              id="role-btn-objector"
              onClick={() => setSelectedRole('auction-objector')}
              className={`p-3 rounded-xl border text-right transition-all flex flex-col justify-between gap-2 min-h-[76px] col-span-2 sm:col-span-1 ${
                selectedRole === 'auction-objector'
                  ? 'bg-[#E5C158]/15 border-[#E5C158] text-[#E5C158] shadow-lg shadow-[#E5C158]/10'
                  : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-900'
              }`}
            >
              <div className="flex items-center justify-between">
                <AlertTriangle className="w-4 h-4" />
                {selectedRole === 'auction-objector' && <Check className="w-3.5 h-3.5" />}
              </div>
              <span className="text-xs font-bold leading-tight">اعتراض و ابطال مزایده</span>
            </button>
          </div>

          {/* Dynamic Result Display Card */}
          <div className="p-5 md:p-6 rounded-2xl bg-[#070B15] border border-slate-800 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
              <div className="space-y-1">
                <span className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${rec.badgeColor}`}>
                  <Sparkles className="w-3 h-3" />
                  {rec.badge}
                </span>
                <h4 className="text-base md:text-lg font-bold text-white mt-1">{rec.title}</h4>
              </div>
              <div className="flex items-center gap-2 text-xs text-amber-400 bg-amber-500/10 border border-amber-500/30 px-3 py-1.5 rounded-xl font-medium">
                <Clock className="w-4 h-4 shrink-0" />
                <span>{rec.deadlineNotice}</span>
              </div>
            </div>

            <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-medium">
              {rec.statusSummary}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Box 1: Action */}
              <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-2">
                <span className="text-xs font-bold text-[#E5C158] flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  اقدام فوری پیشنهادی:
                </span>
                <p className="text-xs text-slate-300 leading-relaxed">{rec.immediateAction}</p>
                <div className="pt-2 text-[11px] text-slate-400 border-t border-slate-800">
                  <strong className="text-slate-300">مستند قانونی: </strong>
                  {rec.legalArticle}
                </div>
              </div>

              {/* Box 2: Documents */}
              <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-2">
                <span className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-indigo-400" />
                  مدارک و الزامات پرونده:
                </span>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {rec.requiredDocuments.map((doc, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0 mt-1.5" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Critical warning */}
            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-900/40 text-xs text-rose-300 flex items-start gap-2.5">
              <AlertOctagon className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                <strong className="font-bold text-rose-200">هشدار بسیار مهم: </strong>
                {rec.criticalWarning}
              </p>
            </div>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
              <Link
                id="wizard-service-link"
                href={rec.serviceLink.href}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#E5C158] to-[#C59B27] text-[#070B15] font-black text-xs shadow-md shadow-[#E5C158]/20 hover:brightness-110 transition-all"
              >
                <span>{rec.serviceLink.title}</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </Link>

              {rec.sampleLink && (
                <Link
                  id="wizard-sample-link"
                  href={rec.sampleLink.href}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700 transition-colors"
                >
                  <FileCheck2 className="w-3.5 h-3.5 text-[#E5C158]" />
                  <span>{rec.sampleLink.title}</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ---------------------------------------------------- */}
      {/* 2. PRE-BID RISK CHECKLIST (چک لیست بررسی ریسک) */}
      {/* ---------------------------------------------------- */}
      <div className="p-6 md:p-8 rounded-3xl bg-slate-900/50 border border-slate-800 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg md:text-xl font-black text-white">
                چک لیست هوشمند ارزیابی ریسک قبل از ورود به مزایده
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                پیش از تودیع تضمین مقرر در آگهی و ثبت پیشنهاد قیمت، موارد زیر را بررسی کرده و تیک بزنید تا ریسک های خرید ارزیابی شود.
              </p>
            </div>
          </div>

          {/* Score Badge */}
          <div className="flex items-center gap-2 bg-slate-800 px-4 py-2 rounded-2xl border border-slate-700 self-start sm:self-auto">
            <span className="text-xs text-slate-400">ضریب امنیت:</span>
            <span
              className={`text-sm font-black ${
                readinessPercent >= 80
                  ? 'text-emerald-400'
                  : readinessPercent >= 50
                  ? 'text-amber-400'
                  : 'text-rose-400'
              }`}
            >
              {readinessPercent}٪
            </span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
          <div
            className={`h-2.5 transition-all duration-300 ${
              readinessPercent >= 80
                ? 'bg-emerald-500'
                : readinessPercent >= 50
                ? 'bg-amber-500'
                : 'bg-rose-500'
            }`}
            style={{ width: `${readinessPercent}%` }}
          />
        </div>

        {/* Checklist items */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {[
            {
              id: 'item1',
              category: 'الزام قانونی آمره',
              categoryColor: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
              title: 'بازدید فیزیکی از مال در بازه ۵ روزه قبل از حراج (ماده ۱۲۶ ق.ا.ا.م)',
              desc: 'مشاهده سلامت بدنه، موتور، مدارک، یا وضعیت سازه و مصالح آپارتمان با هماهنگی دادورز.',
            },
            {
              id: 'item2',
              category: 'مدیریت ریسک عملیاتی',
              categoryColor: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
              title: 'استعلام وضعیت تخلیه، معارض یا حضور مستاجر در ملک توقیفی',
              desc: 'اطمینان از اینکه خلع ید یا تخلیه بر عهده دادگاه است یا خریدار باید جداگانه دادخواست دهد.',
            },
            {
              id: 'item3',
              category: 'الزام قانونی و ثبتی',
              categoryColor: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
              title: 'استعلام سوابق ثبتی، بازداشتی های مقدم و در رهن بودن ملک در اداره ثبت',
              desc: 'بررسی عدم توقیف مقدم توسط سایر طلبکاران یا قرار نگرفتن در وثیقه اسناد رسمی.',
            },
            {
              id: 'item4',
              category: 'شرایط اختصاصی آگهی',
              categoryColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
              title: 'بررسی خلافی سنگین، جرایم انباشته و امکان تعویض پلاک خودرو',
              desc: 'استعلام شماره شاسی در سامانه پلیس راهور برای اطمینان از اصالت فنی و عدم دو تکه بودن.',
            },
            {
              id: 'item5',
              category: 'شرایط اختصاصی آگهی',
              categoryColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
              title: 'محاسبه بدهی عوارض شهرداری، پایان کار، دارایی و مالیات نقل و انتقال',
              desc: 'روشن بودن مسئول پرداخت این هزینه ها در مفاد آگهی مزایده.',
            },
            {
              id: 'item6',
              category: 'مدیریت ریسک نقدینگی',
              categoryColor: 'text-rose-400 bg-rose-500/10 border-rose-500/20',
              title: 'تامین وجه باقیمانده بها طبق مهلت آگهی و مقررات مربوط',
              desc: 'مهلت پرداخت از آگهی و مقررات همان مزایده استخراج می شود؛ حکم یک ماه و ضبط سپرده ماده ۱۲۹ فقط در فرض پرداخت بها به وعده توسط دادورز اعمال می شود.',
            },
            {
              id: 'item7',
              category: 'الزام فنی و هویتی',
              categoryColor: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
              title: 'آماده سازی توکن گواهی امضای دیجیتال و حساب ثنا و ستاد به نام خود خریدار',
              desc: 'جلوگیری از رد پیشنهاد به دلیل عدم تطابق امضای الکترونیک یا نقص در اطلاعات بانکی.',
            },
          ].map((item) => (
            <label
              key={item.id}
              htmlFor={`chk-${item.id}`}
              className={`p-3.5 rounded-xl border flex items-start gap-3 cursor-pointer transition-all ${
                checkedItems[item.id]
                  ? 'bg-emerald-950/20 border-emerald-500/50 text-emerald-100'
                  : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-700'
              }`}
            >
              <input
                type="checkbox"
                id={`chk-${item.id}`}
                checked={!!checkedItems[item.id]}
                onChange={() => toggleCheckItem(item.id)}
                className="mt-1 w-4 h-4 rounded border-slate-700 text-emerald-600 focus:ring-emerald-500 focus:ring-offset-slate-900 bg-slate-800"
              />
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${item.categoryColor}`}>
                    {item.category}
                  </span>
                  <span className="text-xs font-bold block">{item.title}</span>
                </div>
                <span className="text-[11px] text-slate-400 block leading-relaxed">
                  {item.desc}
                </span>
              </div>
            </label>
          ))}
        </div>

        {readinessPercent < 80 && (
          <div className="p-3 rounded-xl bg-amber-950/20 border border-amber-900/40 text-xs text-amber-300 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>
              نکته ایمنی: قبل از تیک زدن تمام ۷ بند فوق، پیشنهاد قیمت نهایی را در سامانه ستاد ثبت نکنید.
            </span>
          </div>
        )}
      </div>

      {/* ---------------------------------------------------- */}
      {/* 3. AUCTION FINANCIAL CALCULATOR */}
      {/* ---------------------------------------------------- */}
      <div className="p-6 md:p-8 rounded-3xl bg-gradient-to-br from-[#0C1222] to-[#121A2E] border border-slate-800 shadow-xl space-y-6">
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
          <div className="p-2.5 rounded-xl bg-[#E5C158]/10 text-[#E5C158]">
            <Calculator className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg md:text-xl font-black text-white">
              محاسبه نمونه سپرده ماده ۱۲۹ در فرض پرداخت بها به وعده
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              مبلغ را وارد کنید تا سناریوی خاص سپرده ماده ۱۲۹ در فرض پرداخت بها به وعده نمایش داده شود؛ تضمین سایر مزایده ها تابع آگهی است.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Input field (5 cols) */}
          <div className="md:col-span-5 space-y-2">
            <div className="flex items-center justify-between">
              <label htmlFor="bid-amount-input" className="block text-xs font-bold text-slate-300">
                مبلغ پیشنهادی خرید یا پایه کارشناسی (تومان):
              </label>
              {parsedAmount > 0 && (
                <button
                  type="button"
                  onClick={() => setBidAmountInput('')}
                  className="text-[11px] text-slate-400 hover:text-amber-400 transition-colors flex items-center gap-1 cursor-pointer"
                  title="پاک کردن"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>پاک کردن</span>
                </button>
              )}
            </div>
            <div className="relative">
              <input
                id="bid-amount-input"
                dir="ltr"
                type="text"
                inputMode="numeric"
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
                value={bidAmountInput ? formatDigitString(bidAmountInput) : ''}
                onFocus={(e) => e.target.select()}
                onChange={handleAmountChange}
                placeholder="مثلاً ۵۰۰,۰۰۰,۰۰۰"
                className="w-full pl-16 pr-10 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white font-bold text-sm focus:border-[#E5C158] focus:outline-none tracking-wider text-left font-mono"
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 font-medium pointer-events-none">تومان</span>
              {parsedAmount > 0 && (
                <button
                  type="button"
                  onClick={() => setBidAmountInput('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-500 hover:text-slate-200 transition-colors cursor-pointer"
                  title="پاک کردن"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Quick Presets */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="text-[10px] text-slate-400 font-medium ml-1">مبالغ نمونه:</span>
              {[
                { label: '۱۰۰ میلیون', val: '100000000' },
                { label: '۳۰۰ میلیون', val: '300000000' },
                { label: '۵۰۰ میلیون', val: '500000000' },
                { label: '۱ میلیارد', val: '1000000000' },
                { label: '۲ میلیارد', val: '2000000000' },
              ].map((p) => (
                <button
                  key={p.val}
                  type="button"
                  onClick={() => setBidAmountInput(p.val)}
                  className={`text-[10px] px-2 py-1 rounded-md border transition-all cursor-pointer ${
                    bidAmountInput === p.val
                      ? 'bg-amber-500/20 text-amber-300 border-amber-500/50'
                      : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white hover:border-slate-700'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            {parsedAmount > 0 ? (
              <div className="text-[11px] text-slate-300 bg-slate-950/60 px-3 py-1.5 rounded-lg border border-slate-800/80 flex flex-wrap items-center justify-between gap-1">
                <span>به عدد: <strong className="text-[#E5C158] font-mono">{formatNumber(parsedAmount)}</strong> تومان</span>
                <span className="text-slate-400 font-medium">({numberToPersianWords(parsedAmount)} تومان)</span>
              </div>
            ) : (
              <p className="text-[11px] text-slate-400">
                مبلغ را به تومان وارد نمایید
              </p>
            )}
          </div>

          {/* Results grid (7 cols) */}
          <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Box 1: 10% Deposit */}
            <div className="p-4 rounded-xl bg-slate-900/80 border border-[#E5C158]/40 space-y-1">
              <span className="text-[11px] text-slate-400 block font-medium">
                سپرده ۱۰٪ ماده ۱۲۹:
              </span>
              <span className="text-sm font-black text-[#E5C158] block">
                {formatNumber(deposit10Percent)} <span className="text-[10px] font-normal">تومان</span>
              </span>
              <span className="text-[10px] text-slate-400 block">فقط در فرض پرداخت بها به وعده</span>
            </div>

            {/* Box 2: Remaining Amount */}
            <div className="p-4 rounded-xl bg-slate-900/80 border border-blue-500/30 space-y-1">
              <span className="text-[11px] text-slate-400 block font-medium">
                باقی بها در همان فرض:
              </span>
              <span className="text-sm font-black text-blue-400 block">
                {formatNumber(remaining90Percent)} <span className="text-[10px] font-normal">تومان</span>
              </span>
              <span className="text-[10px] text-slate-400 block">طبق مهلت آگهی و مقررات قابل اعمال</span>
            </div>

            <p className="md:col-span-3 rounded-lg border border-amber-500/20 bg-amber-500/5 p-3 text-xs leading-6 text-amber-100/80">این محاسبه فقط سناریوی ماده ۱۲۹ قانون اجرای احکام مدنی را نشان می دهد؛ یعنی زمانی که دادورز پرداخت بهای مال را به وعده قرار داده باشد. مبلغ تضمین ثبت پیشنهاد و شرایط پرداخت در سایر مزایده ها تابع آگهی و مقررات همان مزایده است.</p>
            {/* Box 3: Transfer & Notary approx */}
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-700 space-y-1">
              <span className="text-[11px] text-slate-400 block font-medium">
                هزینه های انتقال و دفترخانه:
              </span>
              <span className="text-sm font-black text-slate-200 block">
                {formatNumber(estimatedTransferFees)} <span className="text-[10px] font-normal">تومان</span>
              </span>
              <span className="text-[10px] text-slate-400 block">تخمینی طبق شرایط آگهی</span>
            </div>
          </div>
        </div>

        {/* Legal Disclaimer Note on Fees */}
        <div className="p-3.5 rounded-xl bg-slate-900/40 border border-slate-800 text-[11px] text-slate-400 leading-relaxed flex items-start gap-2.5">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          <span>
            <strong className="text-slate-300">مستند قانونی ماده ۱۵۸ ق.ا.ا.م: </strong>
            پرداخت حق الاجرا (نیم عشر اجرایی) قانوناً بر عهده محکوم علیه (بدهکار) است و از حاصل فروش مال وصول می شود؛ بنابراین خریدار مزایده ملزم به پرداخت حق الاجرا مازاد بر ثمن پیشنهادی نیست و صرفاً هزینه های رسمی تنظیم سند و نقل و انتقال را بر اساس قوانین و شرایط آگهی می پردازد.
          </span>
        </div>
      </div>
    </div>
  );
}
