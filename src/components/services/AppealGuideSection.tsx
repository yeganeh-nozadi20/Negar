import Link from 'next/link';
import { Container } from '@/components/ui/container';
import { FileText, Scale, ClipboardCheck, FolderOpen, CheckCircle2, AlertTriangle, BookOpen, ArrowLeft } from 'lucide-react';

export function AppealGuideSection() {
  return (
    <section className="relative space-y-10">
      <Container>
        <div className="text-center space-y-3 mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5C158]/10 border border-[#E5C158]/30 text-[#E5C158] text-xs font-bold">
            <FileText className="w-4 h-4" />
            <span>خدمت تنظیم تخصصی لایحه تجدیدنظرخواهی</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white">
            تنظیم لایحه تجدیدنظرخواهی بر پایه دادنامه و مدارک پرونده
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed">
            موضوع اعتراض، استدلال دادگاه و مدارک پرونده باید در یک متن منسجم به هم مرتبط شوند. این صفحه درباره فرایند تنظیم متن اختصاصی است؛ راهنمای مهلت و مراحل ثبت در مقاله آموزشی جداگانه ارائه شده است.
          </p>
        </div>

        <div id="appeal-drafting-scope" className="bg-[#0D1424] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E5C158]/10 border border-[#E5C158]/30 flex items-center justify-center text-[#E5C158]"><ClipboardCheck className="w-5 h-5" /></div>
            <h3 className="text-xl sm:text-2xl font-black text-white">تنظیم لایحه اعتراض به رای دادگاه؛ خدمت نگارش یار شامل چیست؟</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm leading-7 text-slate-300">
            <div className="p-5 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
              <h4 className="font-bold text-[#E5C158]">بررسی دادنامه و دفاعیات قبلی</h4>
              <p>متن کامل رای، دادخواست یا شکواییه اولیه، لوایح و اسناد ارائه شده کنار هم بررسی می شوند تا مشخص شود دادگاه بر چه مبناهایی تصمیم گرفته و کدام بخش ها محل ایراد است.</p>
            </div>
            <div className="p-5 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
              <h4 className="font-bold text-[#E5C158]">تطبیق ایرادها با جهات قانونی</h4>
              <p>هر ایراد باید با مقررات قابل اعمال در پرونده حقوقی یا کیفری تطبیق داده شود. صرف نارضایتی از نتیجه یا تکرار ادعاهای قبلی، به تنهایی استدلال تجدیدنظرخواهی محسوب نمی شود.</p>
            </div>
            <div className="p-5 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
              <h4 className="font-bold text-[#E5C158]">تنظیم خواسته و نتیجه مورد درخواست</h4>
              <p>درخواست نهایی باید با نوع رای، محدوده اعتراض و اختیارات مرجع رسیدگی هماهنگ باشد؛ از جمله درخواست نقض یا اصلاح رای در حدودی که قانون اجازه می دهد.</p>
            </div>
            <div className="p-5 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
              <h4 className="font-bold text-[#E5C158]">تنظیم فهرست پیوست ها</h4>
              <p>مدارک با عنوان روشن و ترتیب مشخص معرفی می شوند تا ارتباط هر سند با استدلال مربوط در متن قابل پیگیری باشد.</p>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-amber-200 bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 leading-6">
            خدمت نگارش یار شامل بررسی مدارک و تنظیم متن است؛ ثبت رسمی اعتراض، پرداخت هزینه های قانونی، حضور در مرجع قضایی و وکالت در پرونده بر عهده متقاضی یا نماینده قانونی اوست. نتیجه رسیدگی نیز قابل تضمین نیست.
          </p>
        </div>

        <div id="civil-criminal-appeal-drafting" className="bg-[#0D1424] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E5C158]/10 border border-[#E5C158]/30 flex items-center justify-center text-[#E5C158]"><Scale className="w-5 h-5" /></div>
            <h3 className="text-xl sm:text-2xl font-black text-white">تنظیم لایحه تجدیدنظرخواهی حقوقی و کیفری چه تفاوتی دارد؟</h3>
          </div>
          <p className="text-slate-300 text-sm sm:text-base leading-7">عنوان مشابه، به معنای یکسان بودن مبنای قانونی نیست. در تنظیم لایحه باید نوع پرونده، مرجع صادرکننده رای، موضوع محکومیت یا خواسته و مقررات حاکم جداگانه بررسی شوند.</p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="p-5 rounded-2xl bg-[#070B15] border border-slate-800 space-y-4">
              <h4 className="text-lg font-bold text-[#E5C158]">لایحه تجدیدنظرخواهی حقوقی؛ ماده ۳۴۸ قانون آیین دادرسی مدنی</h4>
              <p className="text-sm text-slate-400 leading-7">در پرونده های مدنی، ایرادها باید با یکی از جهات قانونی قابل استناد و با محتوای پرونده مرتبط باشند؛ از جمله:</p>
              <ul className="list-disc pr-5 space-y-2 text-sm text-slate-300 leading-7">
                <li>بی اعتباری مستندات مورد اتکای دادگاه؛</li>
                <li>فقدان شرایط قانونی شهادت شهود؛</li>
                <li>بی توجهی دادگاه به دلایل ابرازی؛</li>
                <li>عدم صلاحیت قاضی یا دادگاه صادرکننده رای؛</li>
                <li>مغایرت رای با موازین شرعی یا مقررات قانونی.</li>
              </ul>
              <h5 className="text-sm font-bold text-white">نمونه شیوه تبدیل ایراد به استدلال</h5>
              <p className="text-xs text-slate-400 leading-6">به جای نوشتن «دادگاه به مدارک من توجه نکرد»، باید سند مشخص، زمان ارائه آن، موضوعی که اثبات می کند و بخش مرتبط از استدلال رای معرفی شود.</p>
            </div>
            <div className="p-5 rounded-2xl bg-[#070B15] border border-slate-800 space-y-4">
              <h4 className="text-lg font-bold text-[#E5C158]">لایحه تجدیدنظرخواهی کیفری؛ ماده ۴۳۴ قانون آیین دادرسی کیفری</h4>
              <p className="text-sm text-slate-400 leading-7">در پرونده های کیفری، جهات اعتراض باید با مفاد ماده ۴۳۴ و موضوع رای انطباق داشته باشند؛ از جمله:</p>
              <ul className="list-disc pr-5 space-y-2 text-sm text-slate-300 leading-7">
                <li>ادعای بی اعتباری ادله یا مدارک استنادی دادگاه؛</li>
                <li>مخالفت رای با قانون؛</li>
                <li>عدم صلاحیت دادگاه صادرکننده رای یا وجود جهت رد دادرس؛</li>
                <li>عدم توجه دادگاه به ادله ابرازی.</li>
              </ul>
              <h5 className="text-sm font-bold text-white">توجه به موضوع و سمت اعتراض کننده</h5>
              <p className="text-xs text-slate-400 leading-6">جهت اعتراض، سمت قانونی شخص و خواسته او باید با یکدیگر سازگار باشند؛ متن یکسان برای متهم، شاکی و مدعی خصوصی مناسب نیست.</p>
            </div>
          </div>
        </div>

        <div id="appeal-documents-checklist" className="bg-[#0D1424] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E5C158]/10 border border-[#E5C158]/30 flex items-center justify-center text-[#E5C158]"><FolderOpen className="w-5 h-5" /></div>
            <h3 className="text-xl sm:text-2xl font-black text-white">برای تنظیم اعتراض به رای دادگاه چه مدارکی لازم است؟</h3>
          </div>
          <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-7">
            <div>
              <h4 className="font-bold text-white mb-1">دادنامه کامل و ابلاغیه</h4>
              <p>تمام صفحات رای و اطلاعات ابلاغ آن را ارسال کنید. تصویر ناقص ممکن است بخش مهمی از استدلال دادگاه یا مشخصات پرونده را پنهان کند.</p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-1">دادخواست یا شکواییه و لوایح مرحله بدوی</h4>
              <p>این اسناد نشان می دهند چه خواسته یا اتهامی مطرح بوده، چه دفاعیاتی ارائه شده و کدام ادعاها در رای پاسخ گرفته یا بدون پاسخ مانده اند.</p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-1">اسناد و دلایل مورد استناد</h4>
              <p>قرارداد، رسید، مکاتبه، نظریه کارشناسی، گواهی یا سایر مدارک مرتبط را با توضیح کوتاه درباره موضوع اثباتی هر کدام ارسال کنید.</p>
            </div>
            <div className="p-4 rounded-xl bg-[#070B15] border border-slate-800">
              <h5 className="font-bold text-[#E5C158] mb-1">ترتیب پیشنهادی پیوست ها</h5>
              <p className="text-xs sm:text-sm text-slate-400">ابتدا دادنامه و ابلاغیه، سپس لوایح و اسناد مرحله بدوی و در ادامه مدارکی که مستقیما به هر ایراد مطرح شده مربوط هستند. ترتیب نهایی با توجه به پرونده تنظیم می شود.</p>
            </div>
          </div>
        </div>

        <div id="appeal-brief-structure" className="bg-[#0D1424] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E5C158]/10 border border-[#E5C158]/30 flex items-center justify-center text-[#E5C158]"><BookOpen className="w-5 h-5" /></div>
            <h3 className="text-xl sm:text-2xl font-black text-white">ساختار یک لایحه تجدیدنظرخواهی منظم چگونه است؟</h3>
          </div>
          <ol className="space-y-3 text-sm sm:text-base text-slate-300 leading-7 list-decimal pr-5">
            <li><strong className="text-white">مشخصات پرونده و طرفین:</strong> مرجع رسیدگی، شماره پرونده و دادنامه، مشخصات اشخاص و سمت هر یک.</li>
            <li><strong className="text-white">تعیین بخش مورد اعتراض:</strong> مشخص کردن اینکه کدام قسمت رای و به چه دلیل مورد اعتراض است.</li>
            <li><strong className="text-white">شرح ایراد و دلیل پشتیبان:</strong> بیان منظم ایراد، اشاره به بخش مرتبط از پرونده و توضیح اثر آن بر نتیجه رای.</li>
            <li><strong className="text-white">مبنای قانونی:</strong> تطبیق ایراد با مقررات قابل اعمال، بدون درج مواد نامرتبط یا استنادهای کلی.</li>
            <li><strong className="text-white">خواسته نهایی و پیوست ها:</strong> بیان روشن درخواست و معرفی مدارکی که در متن به آنها استناد شده است.</li>
          </ol>
          <div className="flex flex-wrap gap-3 text-sm">
            <Link href="/samples/appeal" className="inline-flex items-center gap-2 text-[#E5C158] underline underline-offset-4">مشاهده نمونه لایحه تجدیدنظرخواهی حقوقی و کیفری <ArrowLeft className="w-4 h-4" /></Link>
            <Link href="/samples/civil-appeal-petition" className="inline-flex items-center gap-2 text-[#E5C158] underline underline-offset-4">نمونه دادخواست تجدیدنظرخواهی در دعوای حقوقی <ArrowLeft className="w-4 h-4" /></Link>
          </div>
        </div>

        <div id="appeal-service-scenarios" className="bg-[#0D1424] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E5C158]/10 border border-[#E5C158]/30 flex items-center justify-center text-[#E5C158]"><FileText className="w-5 h-5" /></div>
            <h3 className="text-xl sm:text-2xl font-black text-white">تنظیم لایحه برای وضعیت های مختلف پرونده</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-300 leading-7">
            <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800">
              <h4 className="font-bold text-white mb-2">اعتراض به رای حقوقی یا خانوادگی</h4>
              <p>ایرادهای مربوط به قرارداد، تعهد، محکومیت مالی یا موضوعات خانواده باید با خواسته و مستندات همان پرونده سنجیده شوند.</p>
            </div>
            <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800">
              <h4 className="font-bold text-white mb-2">اعتراض به رای کیفری</h4>
              <p>سمت اعتراض کننده، مفاد حکم، ادله مورد استناد و جهات قانونی اعتراض در تنظیم متن اهمیت دارند.</p>
            </div>
            <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800">
              <h4 className="font-bold text-white mb-2">پاسخ به تجدیدنظرخواهی طرف مقابل</h4>
              <p>اگر طرف مقابل به رای حقوقی اعتراض کرده باشد، متن پاسخ باید بندهای اعتراض او را با رای بدوی و مدارک پرونده تطبیق دهد. <Link href="/samples/cross-appeal-brief" className="text-[#E5C158] underline underline-offset-4">نمونه لایحه پاسخ به اعتراض تجدیدنظرخواهی طرف مقابل</Link> را ببینید.</p>
            </div>
            <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800">
              <h4 className="font-bold text-white mb-2">واخواهی از حکم غیابی</h4>
              <p>واخواهی با تجدیدنظرخواهی متفاوت است و در شرایط قانونی خود مطرح می شود. برای این مسیر، خدمت <Link href="/services/objection-absent-judgment" className="text-[#E5C158] underline underline-offset-4">خدمت تنظیم دادخواست واخواهی از حکم غیابی</Link> را بررسی کنید.</p>
            </div>
          </div>
        </div>

        <div id="appeal-writing-mistakes" className="bg-[#0D1424] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-300"><AlertTriangle className="w-5 h-5" /></div>
            <h3 className="text-xl sm:text-2xl font-black text-white">خطاهای رایج در نوشتن لایحه اعتراض به رای دادگاه</h3>
          </div>
          <div className="space-y-4 text-sm text-slate-300 leading-7">
            <div><h4 className="font-bold text-white">تکرار دفاعیات قبلی بدون پاسخ به استدلال رای</h4><p>لایحه باید توضیح دهد چرا استدلال مشخص دادگاه از نظر متقاضی یا با توجه به مدارک پرونده ایراد دارد.</p></div>
            <div><h4 className="font-bold text-white">بیان اعتراض کلی و احساسی</h4><p>عبارت هایی مانند «رای ناعادلانه است» بدون شرح ایراد و دلیل، موضوع قابل بررسی را برای مرجع رسیدگی روشن نمی کند.</p></div>
            <div><h4 className="font-bold text-white">استناد به ماده قانونی بدون ارتباط با پرونده</h4><p>ذکر شماره ماده کافی نیست؛ باید توضیح داده شود حکم قانونی چگونه به ایراد مطرح شده و خواسته نهایی ارتباط پیدا می کند.</p></div>
            <div><h4 className="font-bold text-white">نادیده گرفتن تفاوت مسیرهای اعتراض</h4><p>تجدیدنظرخواهی، واخواهی، اعتراض به قرار دادسرا و اعتراض به نظریه کارشناسی مسیرهای یکسانی ندارند. برای آشنایی با مهلت و تشریفات، <Link href="/knowledge/how-to-appeal-court-decision" className="text-[#E5C158] underline underline-offset-4">راهنمای مهلت قانونی و مراحل اعتراض به رای دادگاه</Link> را بخوانید.</p></div>
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-gradient-to-r from-[#0C1222] via-[#0F172A] to-[#0C1222] border border-[#E5C158]/30 space-y-4">
          <div className="flex items-center gap-2 text-[#E5C158] font-bold text-sm"><CheckCircle2 className="w-5 h-5" /><span>انتخاب مسیر متناسب با موضوع پرونده</span></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300">
            <div className="p-4 rounded-xl bg-[#070B15] border border-slate-800 space-y-2"><h4 className="font-bold text-white">راهنمای آموزشی</h4><p className="text-slate-400">برای مهلت، مرجع و مراحل ثبت اعتراض، <Link href="/knowledge/how-to-appeal-court-decision" className="text-[#E5C158] underline">آموزش مهلت و مراحل قانونی تجدیدنظرخواهی</Link> را ببینید.</p></div>
            <div className="p-4 rounded-xl bg-[#070B15] border border-slate-800 space-y-2"><h4 className="font-bold text-[#E5C158]">تنظیم متن اختصاصی</h4><p className="text-slate-400">برای بررسی مدارک و سفارش نگارش لایحه متناسب با پرونده، از فرم درخواست همین صفحه استفاده کنید.</p></div>
            <div className="p-4 rounded-xl bg-[#070B15] border border-slate-800 space-y-2"><h4 className="font-bold text-sky-300">نمونه متن</h4><p className="text-slate-400">برای آشنایی با قالب و ترتیب بخش ها، <Link href="/samples/appeal" className="text-[#E5C158] underline">نمونه لایحه تجدیدنظرخواهی</Link> را مشاهده کنید.</p></div>
          </div>
        </div>
      </Container>
    </section>
  );
}
