import type { Metadata } from 'next';
import Link from 'next/link';
import { AuctionsPillarClient } from '@/components/samples/AuctionsPillarClient';
const canonicalUrl = 'https://www.negaresh-yar.ir/samples/auctions';
const faqs = [
 { q: 'از کجا شروع کنم؟', a: 'برای آشنایی با مراحل و مقررات، راهنمای آموزشی را بخوانید؛ برای دریافت متن آماده، نمونه متناسب با موضوع را انتخاب کنید و برای پیگیری تخصصی، صفحه خدمت مربوط را بررسی کنید.' },
 { q: 'آیا مزایده قضایی، دولتی و اموال تملیکی یکسان هستند؟', a: 'خیر. مرجع برگزارکننده، مقررات، سامانه و شرایط هر مزایده متفاوت است و باید از آگهی همان مزایده احراز شود.' },
 { q: 'آیا نگارش یار برنده شدن در مزایده را تضمین می کند؟', a: 'خیر. هیچ تضمینی درباره برنده شدن یا قیمت نهایی ارائه نمی شود. همراهی فقط در حدود اختیارات معتبر و مقررات همان مزایده انجام می شود.' },
];
export const metadata: Metadata = {
 title: 'راهنمای مزایده و اموال تملیکی؛ خدمات و نمونه درخواست | نگارش یار',
 description: 'راهنمای مزایده قضایی، مزایده های دولتی و اموال تملیکی؛ دسترسی به آموزش، نمونه درخواست ها و خدمات مرتبط با هر مرحله.',
 alternates: { canonical: canonicalUrl },
 openGraph: { title: 'راهنمای مزایده و اموال تملیکی | نگارش یار', description: 'مسیر مناسب را میان راهنماها، نمونه درخواست ها و خدمات مزایده انتخاب کنید.', url: canonicalUrl, siteName: 'نگارش یار', type: 'website', locale: 'fa_IR' },
};
const graph = { '@context': 'https://schema.org', '@graph': [
 { '@type': 'Organization', '@id': 'https://www.negaresh-yar.ir/#organization', name: 'نگارش یار', url: 'https://www.negaresh-yar.ir' },
 { '@type': 'WebSite', '@id': 'https://www.negaresh-yar.ir/#website', url: 'https://www.negaresh-yar.ir', name: 'نگارش یار', publisher: { '@id': 'https://www.negaresh-yar.ir/#organization' } },
 { '@type': ['WebPage','CollectionPage'], '@id': canonicalUrl, url: canonicalUrl, name: 'راهنمای مزایده و اموال تملیکی', isPartOf: { '@id': 'https://www.negaresh-yar.ir/#website' }, breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` } },
 { '@type': 'BreadcrumbList', '@id': `${canonicalUrl}#breadcrumb`, itemListElement: [
  { '@type': 'ListItem', position: 1, name: 'صفحه اصلی', item: 'https://www.negaresh-yar.ir' },
  { '@type': 'ListItem', position: 2, name: 'بانک نمونه اسناد', item: 'https://www.negaresh-yar.ir/samples' },
  { '@type': 'ListItem', position: 3, name: 'راهنمای مزایده و اموال تملیکی', item: canonicalUrl },
 ] },
 { '@type': 'ItemList', '@id': `${canonicalUrl}#resources`, itemListElement: ['/knowledge/government-auction-guide','/services/judiciary-auction','/services/government-auctions','/services/impounded-assets-auction','/services/impounded-assets-auction-delivery','/samples/auction-cancellation-objection','/samples/auction-deposit-refund-request','/samples/auction-deed-transfer-request','/samples/impounded-assets-payment-approval-release-request','/samples/impounded-assets-handover-checklist'].map((path,i)=>({ '@type':'ListItem', position:i+1, url:`https://www.negaresh-yar.ir${path}` })) },
 { '@type': 'FAQPage', '@id': `${canonicalUrl}#faq`, mainEntity: faqs.map((item)=>({ '@type':'Question', name:item.q, acceptedAnswer:{ '@type':'Answer', text:item.a } })) },
] };
export default function AuctionsPillarPage() { return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} /><nav aria-label="Breadcrumb" className="mx-auto max-w-6xl px-5 pt-8 text-sm text-slate-400"><Link href="/samples" className="hover:text-amber-300">بانک نمونه اسناد</Link><span className="px-2">/</span><span className="text-amber-300">راهنمای مزایده</span></nav><AuctionsPillarClient faqs={faqs} /></>; }
