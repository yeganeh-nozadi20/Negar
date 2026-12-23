'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Container } from '@/components/ui/container';
import { Search, BookOpen, FileText, BriefcaseBusiness, ArrowLeft, ShieldCheck } from 'lucide-react';
type Resource = { title: string; href: string; description: string; type: 'راهنما'|'خدمت'|'نمونه'; category: string };
const resources: Resource[] = [
 { title:'راهنمای جامع مزایده های قضایی و سامانه ستاد', href:'/knowledge/government-auction-guide', description:'آشنایی با آگهی، ارزیابی، سپرده، تشریفات فروش، اعتراض و انتقال سند.', type:'راهنما', category:'قضایی' },
 { title:'شرکت در مزایده قضایی و اجرای احکام', href:'/services/judiciary-auction', description:'بررسی شرایط و همراهی در فرایند شرکت در مزایده های قضایی.', type:'خدمت', category:'قضایی' },
 { title:'پشتیبانی مزایده های دولتی در سامانه ستاد', href:'/services/government-auctions', description:'راهنمای ثبت نام و ثبت پیشنهاد در مزایده های دستگاه های دولتی.', type:'خدمت', category:'دولتی' },
 { title:'شرکت در مزایده اموال تملیکی', href:'/services/impounded-assets-auction', description:'بررسی آگهی و شرایط کالا و همراهی در مراحل مجاز سامانه ستاد.', type:'خدمت', category:'اموال تملیکی' },
 { title:'پیگیری تحویل کالای برنده شده', href:'/services/impounded-assets-auction-delivery', description:'پیگیری مدارک، مجوز خروج و هماهنگی تحویل پس از برنده شدن.', type:'خدمت', category:'اموال تملیکی' },
 { title:'نمونه درخواست ابطال مزایده', href:'/samples/auction-cancellation-objection', description:'نمونه متن برای طرح اعتراض متناسب با جهات و مستندات پرونده.', type:'نمونه', category:'قضایی' },
 { title:'نمونه درخواست استرداد سپرده مزایده', href:'/samples/auction-deposit-refund-request', description:'الگوی درخواست پیگیری بازگشت سپرده با توجه به وضعیت مزایده.', type:'نمونه', category:'قضایی' },
 { title:'نمونه درخواست انتقال سند ملک مزایده ای', href:'/samples/auction-deed-transfer-request', description:'نمونه درخواست مرتبط با احراز صحت مزایده و انتقال سند ملک.', type:'نمونه', category:'قضایی' },
 { title:'نمونه درخواست تایید پرداخت و مجوز خروج کالا', href:'/samples/impounded-assets-payment-approval-release-request', description:'الگوی اداری پیگیری تایید پرداخت و مجوز خروج کالای خریداری شده.', type:'نمونه', category:'اموال تملیکی' },
 { title:'چک لیست تحویل کالای اموال تملیکی', href:'/samples/impounded-assets-handover-checklist', description:'کنترل مشخصات و ثبت مغایرت هنگام تحویل کالا از انبار.', type:'نمونه', category:'اموال تملیکی' },
];
export function AuctionsPillarClient({ faqs }: { faqs:{q:string;a:string}[] }) {
 const [query,setQuery]=useState(''); const [type,setType]=useState('همه'); const [category,setCategory]=useState('همه');
 const filtered=useMemo(()=>resources.filter(x=>(type==='همه'||x.type===type)&&(category==='همه'||x.category===category)&&`${x.title} ${x.description} ${x.category}`.toLowerCase().includes(query.toLowerCase())),[query,type,category]);
 return <div className="space-y-12 py-8 sm:py-12">
  <section className="rounded-3xl border border-slate-800 bg-gradient-to-b from-[#111b2d] to-[#070b15] py-14 text-center"><Container className="space-y-5">
   <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-300/10 px-4 py-2 text-sm text-amber-200"><BookOpen className="h-4 w-4"/> مرجع راهنمای مزایده و اموال تملیکی</div>
   <h1 className="mx-auto max-w-4xl text-3xl font-black leading-relaxed text-white sm:text-5xl">راهنمای مزایده و اموال تملیکی؛ مسیر درست را انتخاب کنید</h1>
   <p className="mx-auto max-w-3xl text-sm leading-8 text-slate-300 sm:text-base">راهنماهای آموزشی، نمونه درخواست ها و خدمات مرتبط با مزایده قضایی، مزایده های دولتی و اموال تملیکی را یکجا پیدا کنید. مقررات و شرایط هر مزایده را از آگهی همان مورد بررسی کنید.</p>
   <div className="mx-auto flex max-w-xl items-center gap-3 rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3"><Search className="h-5 w-5 shrink-0 text-slate-400"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="جستجو در راهنماها، خدمات و نمونه ها" className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"/></div>
   <div className="flex flex-wrap justify-center gap-2">{['همه','راهنما','خدمت','نمونه'].map(v=><button key={v} onClick={()=>setType(v)} className={`rounded-xl px-4 py-2 text-sm ${type===v?'bg-amber-300 font-bold text-slate-950':'border border-slate-700 bg-slate-900 text-slate-300'}`}>{v}</button>)}</div>
   <div className="flex flex-wrap justify-center gap-2">{['همه','قضایی','دولتی','اموال تملیکی'].map(v=><button key={v} onClick={()=>setCategory(v)} className={`rounded-xl px-3 py-1.5 text-xs ${category===v?'border border-amber-300/50 text-amber-200':'border border-slate-800 text-slate-400'}`}>{v}</button>)}</div>
  </Container></section>
  <Container className="space-y-10">
   <section className="rounded-3xl border border-amber-300/25 bg-amber-300/5 p-6 sm:p-8"><div className="flex items-center gap-3 text-amber-200"><BriefcaseBusiness className="h-6 w-6"/><span className="text-sm font-bold">خدمت ویژه اموال تملیکی</span></div><h2 className="mt-3 text-2xl font-black text-white">بررسی آگهی و همراهی در شرکت در مزایده اموال تملیکی</h2><p className="mt-3 max-w-3xl text-sm leading-8 text-slate-300">مشخصات کالا و سقف بودجه خود را اعلام کنید تا شرایط آگهی، مدارک، مهلت ها و مراحل مجاز بررسی شود. ثبت پیشنهاد و هر پرداخت فقط با تایید متقاضی انجام می شود؛ برنده شدن یا قیمت نهایی قابل تضمین نیست.</p><Link href="/services/impounded-assets-auction" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-amber-300 px-5 py-3 text-sm font-bold text-slate-950">مشاهده جزئیات خدمت <ArrowLeft className="h-4 w-4"/></Link></section>
   <section><div className="mb-5 flex items-center justify-between gap-3"><h2 className="text-2xl font-black text-white">همه مسیرهای مرتبط</h2><span className="text-xs text-slate-400">{filtered.length} مورد</span></div><div className="grid gap-4 md:grid-cols-2">{filtered.map(x=><Link key={x.href} href={x.href} className="group rounded-2xl border border-slate-800 bg-[#0c1423] p-5 transition hover:border-amber-300/50"><div className="flex items-center justify-between gap-3"><span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-amber-200">{x.type} · {x.category}</span>{x.type==='راهنما'?<BookOpen className="h-5 w-5 text-slate-500"/>:x.type==='خدمت'?<ShieldCheck className="h-5 w-5 text-slate-500"/>:<FileText className="h-5 w-5 text-slate-500"/>}</div><h3 className="mt-4 text-lg font-bold text-white group-hover:text-amber-200">{x.title}</h3><p className="mt-2 text-sm leading-7 text-slate-400">{x.description}</p><span className="mt-4 inline-flex items-center gap-2 text-sm text-amber-200">مشاهده <ArrowLeft className="h-4 w-4"/></span></Link>)}</div>{filtered.length===0&&<p className="rounded-2xl border border-slate-800 p-8 text-center text-sm text-slate-400">موردی با این مشخصات پیدا نشد.</p>}</section>
   <section className="rounded-3xl border border-slate-800 bg-[#0c1423] p-6 sm:p-8"><h2 className="text-2xl font-black text-white">پرسش های متداول</h2><div className="mt-5 divide-y divide-slate-800">{faqs.map(f=><details key={f.q} className="py-4"><summary className="cursor-pointer font-bold text-slate-200">{f.q}</summary><p className="mt-3 text-sm leading-8 text-slate-400">{f.a}</p></details>)}</div></section>
   <div className="text-center"><Link href="/samples" className="text-sm text-amber-200 hover:text-white">بازگشت به بانک نمونه اسناد</Link></div>
  </Container>
 </div>;
}
