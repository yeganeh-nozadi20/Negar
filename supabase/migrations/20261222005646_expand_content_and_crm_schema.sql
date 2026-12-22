-- Expand the Negar persistence layer without changing existing article, invoice or URL behavior.
create table if not exists public.samples (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  status text not null default 'published' check (status in ('published', 'draft')),
  category text,
  excerpt text,
  seo_title text,
  seo_description text,
  keywords text[] not null default array[]::text[],
  data jsonb not null,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists samples_status_slug_idx on public.samples (status, slug);
create index if not exists samples_category_status_idx on public.samples (category, status);

create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(), name text not null, phone text not null unique,
  original_phone text, email text, total_invoices_count integer not null default 0,
  total_billed_amount numeric(14,2) not null default 0, total_paid_amount numeric(14,2) not null default 0,
  total_unpaid_amount numeric(14,2) not null default 0, last_invoice_date text, last_invoice_number text,
  metadata jsonb not null default '{}'::jsonb, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.service_requests (
  id uuid primary key default gen_random_uuid(), name text not null, phone text, email text,
  service_slug text, description text not null,
  status text not null default 'new' check (status in ('new','reviewing','in_progress','completed','cancelled')),
  metadata jsonb not null default '{}'::jsonb, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create index if not exists service_requests_status_created_idx on public.service_requests (status, created_at desc);
create index if not exists service_requests_phone_idx on public.service_requests (phone);
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(), name text not null, email text not null, message text not null,
  source text not null default 'contact_form', status text not null default 'new' check (status in ('new','read','replied','archived')),
  metadata jsonb not null default '{}'::jsonb, created_at timestamptz not null default now()
);
create index if not exists contact_messages_status_created_idx on public.contact_messages (status, created_at desc);
create table if not exists public.uploaded_files (
  id uuid primary key default gen_random_uuid(), bucket_name text not null, object_path text not null,
  original_name text not null, mime_type text, size_bytes bigint,
  customer_id uuid references public.customers(id) on delete set null,
  service_request_id uuid references public.service_requests(id) on delete set null,
  metadata jsonb not null default '{}'::jsonb, created_at timestamptz not null default now(),
  unique (bucket_name, object_path)
);
create index if not exists uploaded_files_customer_idx on public.uploaded_files (customer_id);
create index if not exists uploaded_files_request_idx on public.uploaded_files (service_request_id);

alter table public.samples enable row level security;
alter table public.customers enable row level security;
alter table public.service_requests enable row level security;
alter table public.contact_messages enable row level security;
alter table public.uploaded_files enable row level security;
revoke all on table public.samples, public.customers, public.service_requests, public.contact_messages, public.uploaded_files from anon, authenticated;
grant usage on schema public to service_role;
grant all on table public.samples, public.customers, public.service_requests, public.contact_messages, public.uploaded_files to service_role;
comment on table public.samples is 'Complete published and draft legal/administrative sample documents; full original document payload is preserved in data JSONB.';
comment on table public.customers is 'Customer profiles and invoice-derived aggregates; private server access only.';
comment on table public.service_requests is 'Inbound requests for paid document drafting and related services; private server access only.';
comment on table public.contact_messages is 'Messages submitted through the public contact form; private server access only.';
comment on table public.uploaded_files is 'Private metadata for files stored in Supabase Storage; object contents remain in a private bucket.';

insert into public.services (name, slug, description, category, price, active, sort_order, metadata) values
('تنظیم تخصصی دادخواست و شکواییه','srv-1','تنظیم دادخواست‌های حقوقی، خانواده، ملکی و شکواییه‌های کیفری برای سامانه ثنا','اوراق قضایی',450000,true,1,'{"customId":"srv-1","defaultPrice":450000,"enabled":true}'::jsonb),
('تنظیم لایحه دفاعیه و تجدیدنظرخواهی','srv-2','نگارش لایحه دفاعیه دادگاه بدوی، تجدیدنظر، واخواهی و فرجام‌خواهی دیوان عالی','لوایح و اعتراضات',650000,true,2,'{"customId":"srv-2","defaultPrice":650000,"enabled":true}'::jsonb),
('تنظیم نامه اداری و عریضه رسمی','srv-3','نگارش نامه به ادارات، دفتر مقام معظم رهبری، ریاست جمهوری و نهادهای دولتی','مکاتبات اداری',250000,true,3,'{"customId":"srv-3","defaultPrice":250000,"enabled":true}'::jsonb),
('ثبت‌نام و شرکت در مزایدات دولتی و قضایی','srv-4','دریافت توکن، گواهی امضای الکترونیک، ثبت پیشنهاد قیمت در ستاد ایران و سازمان اموال تملیکی','مزایدات',350000,true,4,'{"customId":"srv-4","defaultPrice":350000,"enabled":true}'::jsonb),
('تنظیم دادخواست اعسار و تقسیط بدهی','srv-5','تنظیم دادخواست اعسار از پرداخت محکوم‌به، هزینه دادرسی و استشهادیه شهود','اعسار و مالی',400000,true,5,'{"customId":"srv-5","defaultPrice":400000,"enabled":true}'::jsonb),
('درخواست تقلیل و تبدیل قرار وثیقه','srv-6','درخواست کاهش مبلغ وثیقه، تبدیل وثیقه به کفالت، آزادی مشروط و مرخصی زندانی','امور کیفری',500000,true,6,'{"customId":"srv-6","defaultPrice":500000,"enabled":true}'::jsonb),
('خدمات کافی‌نت آنلاین غیرحضوری','srv-7','ثبت‌نام سامانه ثنا، امور بیمه، مالیات، ثبت خودرو و ثبت‌نام‌های اینترنتی سراسری','کافی‌نت',150000,true,7,'{"customId":"srv-7","defaultPrice":150000,"enabled":true}'::jsonb),
('تفسیر و تحلیل رای دادگاه و ابلاغیه','srv-8','بررسی مفاد ابلاغیه‌های عدل ایران و تعیین مهلت‌های قانونی و راهکار اعتراض','مشاوره',200000,true,8,'{"customId":"srv-8","defaultPrice":200000,"enabled":true}'::jsonb)
on conflict (slug) do nothing;
insert into public.site_settings (key, value) values ('general', jsonb_build_object(
'companyName','دفتر نگارش یار - خدمات حقوقی و اداری اینترنتی','logoUrl','/logo.jpg','phone','09915147789',
'address','مشهد، خراسان رضوی - خدمات غیرحضوری و سراسری','city','مشهد','province','خراسان رضوی',
'invoicePrefix','NY-1403-','nextInvoiceNumber',1001,'currency','تومان','invoiceTitle','صورت‌حساب خدمات نگارش یار',
'headerSubtitle','دفتر تخصصی تنظیم دادخواست، شکواییه، لایحه دفاعیه و نامه‌های اداری',
'invoiceFooterText','با تشکر از اعتماد شما به دفتر نگارش یار. تمامی خدمات بر اساس درخواست مشتری و استانداردهای حقوقی و اداری کشور ارائه گردیده است.',
'invoiceDescription','توضیحات اختصاصی فاکتور، شرایط تحویل خدمات، شماره حساب و راهنمای پرداخت.',
'paymentGatewayUrl','','geminiApiKey','','openaiApiKey','','activeAiProvider','auto')) on conflict (key) do nothing;
