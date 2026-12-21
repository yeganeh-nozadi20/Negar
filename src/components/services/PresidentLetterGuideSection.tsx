import React from 'react';
import Link from 'next/link';
import { Container } from '@/components/ui/container';
import { FileText, ClipboardList, CheckCircle2, Sparkles, ArrowLeft } from 'lucide-react';

export function PresidentLetterGuideSection() {
  return (
    <section className="relative space-y-8">
      <Container>
        <div className="text-center space-y-3 mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5C158]/10 border border-[#E5C158]/30 text-[#E5C158] text-xs font-bold">
            <Sparkles className="w-4 h-4" />
            <span>خدمت نگارش اختصاصی و سفارشی</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white">
            تنظیم نامه به رئیس جمهور بر اساس موضوع و مدارک شما
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed">
            هدف این خدمت، تهیه متنی اختصاصی برای بیان روشن مسئله و خواسته شماست؛ نه ارائه یک نمونه عمومی یا آموزش مراحل ثبت درخواست.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="p-5 rounded-2xl bg-[#0D1424] border border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#E5C158]/10 border border-[#E5C158]/30 flex items-center justify-center text-[#E5C158]">
              <ClipboardList className="w-5 h-5" />
            </div>
            <h3 className="font-black text-white">۱. بررسی موضوع و خواسته</h3>
            <p className="text-slate-400 text-sm leading-relaxed">شرح ماجرا، هدف مکاتبه، اقدامات قبلی و خواسته نهایی شما بررسی و نکات اصلی استخراج می شود.</p>
          </div>
          <div className="p-5 rounded-2xl bg-[#0D1424] border border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#E5C158]/10 border border-[#E5C158]/30 flex items-center justify-center text-[#E5C158]">
              <FileText className="w-5 h-5" />
            </div>
            <h3 className="font-black text-white">۲. بررسی مدارک و تنظیم متن</h3>
            <p className="text-slate-400 text-sm leading-relaxed">مستندات مرتبط در نگارش نامه لحاظ می شوند تا متن نهایی روشن، منسجم و متناسب با وضعیت شما باشد.</p>
          </div>
          <div className="p-5 rounded-2xl bg-[#0D1424] border border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#E5C158]/10 border border-[#E5C158]/30 flex items-center justify-center text-[#E5C158]">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h3 className="font-black text-white">۳. بازبینی و تحویل</h3>
            <p className="text-slate-400 text-sm leading-relaxed">متن از نظر وضوح خواسته، انسجام و نگارش اداری بازبینی و در قالب توافق شده تحویل می شود.</p>
          </div>
        </div>

        <div className="p-6 sm:p-8 rounded-3xl bg-[#0D1424] border border-[#E5C158]/25 space-y-4 mb-8">
          <h3 className="text-lg sm:text-xl font-black text-white">برای شروع چه چیزهایی ارسال کنم؟</h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-300">
            <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 text-[#E5C158] shrink-0" /> شرح کوتاه و دقیق موضوع</li>
            <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 text-[#E5C158] shrink-0" /> خواسته مشخص و نتیجه مورد انتظار</li>
            <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 text-[#E5C158] shrink-0" /> سوابق پیگیری و پاسخ های قبلی</li>
            <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 text-[#E5C158] shrink-0" /> مدارک مرتبط با موضوع</li>
          </ul>
        </div>

        <div className="p-5 rounded-2xl bg-[#070B15] border border-slate-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1">
            <h3 className="font-bold text-white">راهنمای ثبت درخواست و مشاهده نمونه نامه</h3>
            <p className="text-slate-400 text-sm">برای آموزش مسیر ثبت در سامانه و دیدن الگوی عمومی، به منابع آموزشی و نمونه مراجعه کنید.</p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm">
            <Link href="/knowledge/how-to-write-president-letter" className="inline-flex items-center gap-1 text-slate-300 hover:text-white">
              <span>راهنمای سامانه ۱۱۱</span><ArrowLeft className="w-3.5 h-3.5" />
            </Link>
            <Link href="/samples/president-letter" className="inline-flex items-center gap-1 text-[#E5C158] font-bold hover:underline">
              <span>نمونه نامه</span><ArrowLeft className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
