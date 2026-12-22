-- Application persistence schema for the Negar Next.js application.
-- Access is restricted to the service_role used by the server-only secret key.
-- Public and authenticated clients must not access these administrative tables.

create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text,
  content text not null default '',
  status text not null default 'draft'
    check (status in ('draft', 'published', 'paused')),
  seo_title text,
  seo_description text,
  keywords text[] not null default array[]::text[],
  category text,
  published_at timestamptz,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  category text,
  price numeric(14, 2) not null default 0,
  active boolean not null default true,
  sort_order integer not null default 0,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.invoices (
  id uuid primary key default gen_random_uuid(),
  invoice_number bigint not null,
  status text not null default 'issued'
    check (status in ('draft', 'issued', 'unpaid', 'paid', 'cancelled')),
  subtotal numeric(14, 2) not null default 0,
  discount numeric(14, 2) not null default 0,
  tax numeric(14, 2) not null default 0,
  total numeric(14, 2) not null default 0,
  notes text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists articles_status_created_at_idx
  on public.articles (status, created_at desc);

create index if not exists services_active_sort_order_idx
  on public.services (active, sort_order);

create index if not exists invoices_created_at_idx
  on public.invoices (created_at desc);

create index if not exists invoices_invoice_number_idx
  on public.invoices (invoice_number);

alter table public.site_settings enable row level security;
alter table public.articles enable row level security;
alter table public.services enable row level security;
alter table public.invoices enable row level security;

revoke all on table public.site_settings, public.articles, public.services, public.invoices
  from anon, authenticated;

grant usage on schema public to service_role;
grant all on table public.site_settings, public.articles, public.services, public.invoices
  to service_role;

comment on table public.site_settings is
  'Private application settings stored as JSON; server access only.';
comment on table public.articles is
  'Knowledge-base articles managed by the Negar application; server access only.';
comment on table public.services is
  'Service catalogue managed by the Negar application; server access only.';
comment on table public.invoices is
  'Customer invoices managed by the Negar application; server access only.';
