-- reservationsテーブル
create table if not exists public.reservations (
  id uuid default gen_random_uuid() primary key,
  created_at timestamptz default now(),
  name text not null,
  email text not null,
  phone text,
  date1 date,
  time1 text,
  date2 date,
  time2 text,
  message text,
  status text default 'pending' check (status in ('pending', 'confirmed', 'cancelled'))
);

-- RLS有効化
alter table public.reservations enable row level security;

-- サービスロールからのinsertを許可（フォーム送信用）
create policy "anon can insert" on public.reservations
  for insert to anon with check (true);

-- 認証済みユーザー（管理者）は全操作可
create policy "auth full access" on public.reservations
  for all to authenticated using (true) with check (true);
