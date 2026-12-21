import React from 'react';
import Link from 'next/link';
import { Container } from '@/components/ui/container';
import { FileText, AlertCircle, Sparkles, ArrowLeft, Compass, FileCheck } from 'lucide-react';

export function LeaderOfficeLetterGuideSection() {
  return (
    <section className="relative space-y-12">
      <Container>
        <div className="text-center space-y-3 mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5C158]/10 border border-[#E5C158]/30 text-[#E5C158] text-xs font-bold">
            <Sparkles className="w-4 h-4" />
            <span>خدمت نگارش اختصاصی و مستند</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white">
            کارشناس نگارش چگونه به نوشتن نامه شما به دفتر رهبری کمک می کند؟
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed">
            وقتی متن عمومی برای بیان شرایط شما کافی نیست، موضوع و مدارک بررسی می شود تا نامه ای اختصاصی، روشن و متناسب با درخواستتان تدوین شود.
          </p>
        </div>

        <div id="leader-letter-drafting-scope" className="bg-[#0D1424] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E5C158]/10 border border-[#E5C158]/30 flex items-center justify-center text-[#E5C158]"><Compass className="w-5 h-5" /></div>
            <h3 className="text-xl sm:text-2xl font-black text-white">۱. تنظیم اختصاصی چه تفاوتی با استفاده از یک متن آماده دارد؟</h3>
          </div>
          <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed text-justify">
            <p>نمونه های عمومی فقط برای آشنایی با قالب نامه کاربرد دارند. در خدمت اختصاصی، ابتدا وضعیت شما، هدف از مکاتبه، سوابق پیگیری و مدارکی که در اختیار دارید بررسی می شود. سپس متن بر اساس همان اطلاعات نوشته می شود؛ بنابراین نامه صرفا با جایگزین کردن نام و مشخصات در یک الگوی ثابت تهیه نمی شود.</p>
            <p>کارشناس نگارش کمک می کند مسئله اصلی از توضیحات فرعی جدا شود، ترتیب اتفاقات و مکاتبات روشن باشد و درخواست نهایی با زبانی محترمانه و قابل فهم بیان شود. قوت متن به دقت اطلاعات و مدارک وابسته است و به معنای تضمین نتیجه یا موافقت مرجع مخاطب نیست.</p>
            <div className="p-4 rounded-xl bg-[#070B15] border border-[#E5C158]/20 text-slate-300 text-xs sm:text-sm leading-relaxed"><strong className="text-[#E5C158]">توجه:</strong> خدمت نگارش شامل تنظیم متن و آماده سازی فایل است. ثبت درخواست، ارسال نامه و پیگیری پاسخ بر عهده متقاضی است؛ همچنین مسیرهای اعتراض یا پیگیری قانونی باید جداگانه رعایت شوند.</div>
          </div>
        </div>

        <div id="leader-letter-workflow" className="bg-[#0D1424] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E5C158]/10 border border-[#E5C158]/30 flex items-center justify-center text-[#E5C158]"><FileCheck className="w-5 h-5" /></div>
            <h3 className="text-xl sm:text-2xl font-black text-white">۲. فرایند کمک تخصصی برای نوشتن نامه به رهبری</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-300">
            <div className="p-5 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2"><h4 className="font-bold text-[#E5C158]">۱. شناخت مسئله و خواسته</h4><p className="text-slate-400 leading-relaxed">موضوع نامه، هدف متقاضی، مخاطب و اقداماتی که پیش از این انجام شده مشخص می شود تا متن از ابتدا مسیر روشنی داشته باشد.</p></div>
            <div className="p-5 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2"><h4 className="font-bold text-[#E5C158]">۲. بررسی مدارک و سوابق</h4><p className="text-slate-400 leading-relaxed">اسناد مرتبط، تاریخ ها، شماره مکاتبات و پاسخ های قبلی مرور می شود و نکات قابل اتکا برای درج در نامه انتخاب می گردد.</p></div>
            <div className="p-5 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2"><h4 className="font-bold text-[#E5C158]">۳. تدوین و نگارش اختصاصی</h4><p className="text-slate-400 leading-relaxed">متن با ساختار رسمی، شرح منسجم، استدلال متناسب با مدارک و یک خواسته روشن تنظیم می شود.</p></div>
            <div className="p-5 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2"><h4 className="font-bold text-[#E5C158]">۴. بازبینی و تحویل</h4><p className="text-slate-400 leading-relaxed">مشخصات، تاریخ ها، شماره ها و پیوست های اشاره شده کنترل و نسخه Word قابل ویرایش و PDF تحویل داده می شود.</p></div>
          </div>
        </div>

        <div id="leader-letter-evidence" className="bg-[#0D1424] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E5C158]/10 border border-[#E5C158]/30 flex items-center justify-center text-[#E5C158]"><FileText className="w-5 h-5" /></div>
            <h3 className="text-xl sm:text-2xl font-black text-white">۳. برای تنظیم نامه اختصاصی چه اطلاعاتی لازم است؟</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-300">
            <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2"><h4 className="font-bold text-[#E5C158]">شرح روشن درخواست</h4><p className="text-slate-400 leading-relaxed">چه اتفاقی افتاده، چه مسئله ای باقی مانده و دقیقا چه چیزی از مخاطب درخواست می کنید؟</p></div>
            <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2"><h4 className="font-bold text-[#E5C158]">سوابق و مکاتبات قبلی</h4><p className="text-slate-400 leading-relaxed">تاریخ مراجعه ها، شماره نامه ها، پاسخ ها و پیگیری هایی که به موضوع اصلی مربوط هستند.</p></div>
            <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2"><h4 className="font-bold text-[#E5C158]">مدارک متناسب با موضوع</h4><p className="text-slate-400 leading-relaxed">مدارک مالی، پزشکی، اداری، بانکی، شرکتی یا قضایی که برای توضیح درخواست ضرورت دارند.</p></div>
            <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2"><h4 className="font-bold text-[#E5C158]">مشخصات و اطلاعات ضروری</h4><p className="text-slate-400 leading-relaxed">مشخصات متقاضی و راه تماس لازم؛ اطلاعات حساس و غیرمرتبط نباید ارسال شوند.</p></div>
          </div>
        </div>

        <div id="leader-letter-pricing" className="bg-[#0D1424] border border-[#E5C158]/30 rounded-3xl p-6 sm:p-10 space-y-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E5C158]/10 border border-[#E5C158]/30 flex items-center justify-center text-[#E5C158]"><Sparkles className="w-5 h-5" /></div>
            <h3 className="text-xl sm:text-2xl font-black text-white">۴. هزینه تنظیم و نوشتن نامه به بیت رهبری</h3>
          </div>
          <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
            <p>هزینه تنظیم نامه به رهبر با توجه به پیچیدگی موضوع، حجم مدارک و میزان بررسی موردنیاز متفاوت است. مبلغ نهایی پیش از شروع کار به متقاضی اعلام می شود.</p>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-2xl bg-[#070B15] border border-[#E5C158]/25 p-5">
              <span className="text-slate-400 font-bold">شروع قیمت تنظیم نامه</span>
              <strong className="text-[#E5C158] text-2xl sm:text-3xl">۵۰۰ هزار تومان</strong>
            </div>
            <p>اگر قصد سفارش نوشتن نامه به رهبر را دارید، می توانید موضوع و مدارک خود را ارسال کنید تا هزینه دقیق تنظیم متن مشخص شود.</p>
            <p className="text-slate-400 text-xs sm:text-sm">قیمت نوشتن نامه به دفتر رهبر نیز بر اساس همین معیارها و پس از بررسی اطلاعات و مدارک تعیین می شود.</p>
            <div className="pt-1">
              <Link href="/request?service=leader-office-letter" className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#E5C158] text-[#070B15] font-black hover:bg-[#d4b045] transition-colors text-sm"><span>ثبت سفارش و برآورد هزینه</span><ArrowLeft className="w-4 h-4" /></Link>
            </div>
          </div>
        </div>

        <div id="leader-letter-quality" className="bg-[#0D1424] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E5C158]/10 border border-[#E5C158]/30 flex items-center justify-center text-[#E5C158]"><AlertCircle className="w-5 h-5" /></div>
            <h3 className="text-xl sm:text-2xl font-black text-white">۵. معیارهای یک نامه منسجم و قابل بررسی</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-300">
            <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2"><h4 className="font-bold text-white">موضوع دقیق و محدود</h4><p className="text-slate-400 leading-relaxed">عنوان نامه باید مسئله اصلی را نشان دهد و چند درخواست نامرتبط را در هم ادغام نکند.</p></div>
            <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2"><h4 className="font-bold text-white">شرح منظم و مستند</h4><p className="text-slate-400 leading-relaxed">اتفاقات و پیگیری ها به ترتیب زمانی بیان می شوند و ادعاهای مهم به مدارک موجود تکیه می کنند.</p></div>
            <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2"><h4 className="font-bold text-white">لحن محترمانه و روشن</h4><p className="text-slate-400 leading-relaxed">از اغراق، تکرار، ادبیات تهدیدآمیز و جملات مبهم پرهیز می شود تا پیام اصلی خوانا بماند.</p></div>
            <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2"><h4 className="font-bold text-white">خواسته متناسب با موضوع</h4><p className="text-slate-400 leading-relaxed">درخواست نهایی مشخص و با مدارک و حدود اختیارات مرجع مخاطب هماهنگ می شود.</p></div>
          </div>
          <div className="p-4 rounded-xl bg-[#070B15] border border-amber-500/20 text-amber-200 text-xs sm:text-sm leading-relaxed">نگارش حرفه ای می تواند مسئله و مستندات شما را روشن تر ارائه کند؛ اما دریافت کمک مالی، وام، مجوز، ارجاع یا پاسخ مثبت را تضمین نمی کند و جایگزین مهلت ها و راه های اعتراض قانونی نیست.</div>
        </div>

        <div className="p-6 rounded-3xl bg-gradient-to-r from-[#0C1222] via-[#0F172A] to-[#0C1222] border border-[#E5C158]/30 space-y-4">
          <div className="flex items-center gap-2 text-[#E5C158] font-bold text-sm"><Sparkles className="w-5 h-5" /><span>از بررسی پرونده تا تحویل نامه اختصاصی</span></div>
          <p className="text-slate-300 text-sm leading-relaxed">اگر برای نوشتن نامه به رهبری به کمک کارشناس نیاز دارید، شرح موضوع و مدارک خود را ارسال کنید. متن پس از بررسی و متناسب با شرایط شما تنظیم می شود.</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/request?service=leader-office-letter" className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#E5C158] text-[#070B15] font-black hover:bg-[#d4b045] transition-colors text-sm"><span>درخواست تنظیم اختصاصی نامه</span><ArrowLeft className="w-4 h-4" /></Link>
            <Link href="/samples/leader-office-letter" className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-slate-700 text-slate-300 hover:text-white hover:border-slate-500 transition-colors text-sm"><span>مشاهده نمونه های رایگان</span><ArrowLeft className="w-4 h-4" /></Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
