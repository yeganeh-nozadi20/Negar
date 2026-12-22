import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { createClient } from '@supabase/supabase-js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const storePath = path.join(root, 'src/lib/stores/samples-store.ts');
const samplesDirectory = path.join(root, 'src/data/samples');

function collectTypeScriptFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true })
    .flatMap((entry) => entry.isDirectory()
      ? collectTypeScriptFiles(path.join(directory, entry.name))
      : [path.join(directory, entry.name)])
    .filter((file) => file.endsWith('.ts'));
}

function evaluateDataModule(source, variableName, filename) {
  let code = source.replace(/^import\s+[\s\S]*?from\s+['"][^'"]+['"];?\s*/gm, '');
  code = code
    .replace(/^export\s+const\s+(\w+)\s*:\s*[^=\n]+=/gm, 'const $1 =')
    .replace(/^export\s+const\s+/gm, 'const ')
    .replace(/\s+as\s+const\b/g, '')
    .replace(/\s+satisfies\s+[A-Za-z_$][\w$<>., |\[\]]*/g, '');

  const context = { Date, URL, Intl, Math, JSON, console };
  try {
    vm.runInNewContext(`${code}\n;globalThis.__sample = ${variableName};`, context, {
      filename,
      timeout: 1000,
    });
  } catch (error) {
    throw new Error(`Could not evaluate ${variableName} in ${filename}: ${error.message}`);
  }
  return context.__sample;
}

function normalizeSample(item) {
  const slug = item.slug;
  const rawTitle = item.title || item.h1Title || '';
  const title = rawTitle && rawTitle !== 'undefined' ? rawTitle : 'نمونه سند رسمی و قضایی';
  const shortDescription = item.shortDescription && item.shortDescription !== 'undefined'
    ? item.shortDescription
    : item.heroSubtitle && item.heroSubtitle !== 'undefined' ? item.heroSubtitle : '';
  const content = item.content || item.sampleStructureContent || item.sampleText || '';
  const excerpt = item.excerpt || (item.whatIsParagraphs?.length ? item.whatIsParagraphs[0] : shortDescription);
  const audience = item.audience || 'عموم شهروندان، مراجعین به مراجع قضایی و اداری، متقاضیان و وکلای دادگستری.';
  const messengerMessage = item.messengerMessage || `سلام، درباره ${title} سؤال دارم. لطفاً راهنمایی می‌کنید؟`;
  const whenToUse = item.whenToUse || (item.whenToUseList
    ? item.whenToUseList.map((entry) => ({ title: entry.title, desc: entry.desc || '' })) : []);
  const documents = item.documents || (item.requiredInfoList
    ? item.requiredInfoList.map((entry) => ({ title: entry.title, desc: entry.desc || '' })) : []);
  const importantNotes = item.importantNotes || item.legalNotesList || [
    'پیش از ثبت در سامانه ثنا یا تحویل به مرجع مربوطه، کلیه اطلاعات هویتی و تاریخ‌ها را مجدداً تطبیق دهید.',
    'پیوست کردن منظم اسناد و مستندات ادعایی موجب تسریع در بررسی پرونده می‌گردد.',
    'در صورت نیاز به استدلال‌های تخصصی، مشاوره با کارشناسان نگارش یار توصیه می‌شود.',
  ];
  const commonMistakes = item.commonMistakes || item.commonMistakesList || [{
    mistake: 'عدم درج دقیق شماره پرونده یا ابلاغیه',
    impact: 'تأخیر در ثبت و بایگانی لوایح در شعبه.',
    solution: 'شماره ۱۶ رقمی پرونده و شماره بایگانی را در بالای برگه قید کنید.',
  }];
  const legalBasis = item.legalBasis || [{
    article: 'مقررات عمومی آیین دادرسی و مکاتبات اداری',
    title: 'اصول استنادپذیری اسناد',
    description: 'رعایت سلسله‌مراتب و اختیارات قانونی مرجع رسیدگی‌کننده.',
  }];
  const faq = item.faq || (item.faqs
    ? item.faqs.map((entry) => ({ question: entry.q, answer: entry.a })) : []);
  const rawCategory = item.category || item.categoryName;
  const category = rawCategory && rawCategory !== 'undefined' ? rawCategory : 'درخواست‌های قضایی';

  return {
    ...item,
    id: item.id || slug,
    slug,
    title,
    shortDescription,
    category,
    intent: item.intent || 'legal-document',
    excerpt,
    content,
    audience,
    whenToUse,
    documents,
    importantNotes,
    commonMistakes,
    legalBasis,
    faq,
    messengerMessage,
    publishedAt: item.publishedAt || '2026-01-15T08:00:00.000Z',
    updatedAt: item.updatedAt || '2026-08-16T12:00:00.000Z',
    author: item.author || { name: 'تیم حقوقی نگارش یار', role: 'متخصص تنظیم اوراق قضایی و اداری' },
    reviewer: item.reviewer || {
      name: 'بررسی و نظارت حقوقی نگارش یار',
      role: 'دپارتمان نظارت بر متون و استانداردهای دادرسی',
      date: '2026-08-16',
    },
    status: item.status || 'published',
    relatedSamples: item.relatedSamples || [],
  };
}

async function main() {
  const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !secretKey || secretKey.startsWith('sb_publishable_')) {
    throw new Error('Set SUPABASE_URL and the server-only SUPABASE_SECRET_KEY before running this script.');
  }

  const storeSource = fs.readFileSync(storePath, 'utf8');
  const start = storeSource.indexOf('const rawSamples: SampleDocument[] = [');
  const end = storeSource.indexOf('\n];', start);
  if (start < 0 || end < 0) throw new Error('Could not locate rawSamples in samples-store.ts.');
  const variableNames = [...storeSource.slice(start, end).matchAll(/\b(sample[A-Za-z0-9]+Data)\b/g)]
    .map((match) => match[1]);

  const files = collectTypeScriptFiles(samplesDirectory);
  const sourceByVariable = new Map();
  for (const filename of files) {
    const source = fs.readFileSync(filename, 'utf8');
    const match = source.match(/^export\s+const\s+(sample[A-Za-z0-9]+Data)\b/m);
    if (match) sourceByVariable.set(match[1], { filename, source });
  }

  const samples = variableNames.map((variableName) => {
    const module = sourceByVariable.get(variableName);
    if (!module) throw new Error(`Sample module not found: ${variableName}`);
    return normalizeSample(evaluateDataModule(module.source, variableName, module.filename));
  });

  const slugs = samples.map((sample) => sample.slug);
  if (!samples.length || slugs.some((slug) => !slug) || new Set(slugs).size !== slugs.length) {
    throw new Error(`Unexpected source sample set: ${samples.length} records, ${new Set(slugs).size} unique slugs.`);
  }

  const supabase = createClient(supabaseUrl, secretKey, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });

  const rows = samples.map((sample) => ({
    slug: sample.slug,
    title: sample.title,
    status: sample.status,
    category: sample.category,
    excerpt: sample.excerpt || null,
    seo_title: sample.metaTitle || null,
    seo_description: sample.metaDescription || null,
    keywords: sample.keywords || [],
    data: sample,
    published_at: sample.publishedAt || null,
    updated_at: sample.updatedAt || new Date().toISOString(),
  }));

  const batches = [];
  let batch = [];
  let batchBytes = 0;
  for (const row of rows) {
    const bytes = Buffer.byteLength(JSON.stringify(row));
    if (batch.length && batchBytes + bytes > 110000) {
      batches.push(batch);
      batch = [];
      batchBytes = 0;
    }
    batch.push(row);
    batchBytes += bytes;
  }
  if (batch.length) batches.push(batch);

  for (let index = 0; index < batches.length; index += 1) {
    const { error } = await supabase.from('samples').upsert(batches[index], { onConflict: 'slug' });
    if (error) throw new Error(`Sample batch ${index + 1}/${batches.length} failed: ${error.message}`);
  }

  const { count, error } = await supabase.from('samples').select('slug', { count: 'exact', head: true }).in('slug', slugs);
  if (error) throw new Error(`Could not verify sample row count: ${error.message}`);
  if (count !== samples.length) throw new Error(`Verification failed: expected ${samples.length} samples, found ${count}.`);

  console.log(JSON.stringify({ sourceSamples: samples.length, batches: batches.length, databaseRows: count }));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
