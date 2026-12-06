-- Kavanoz: oyun gönderme ve onay düzeni.
-- Supabase panelinde SQL Editor'a yapıştırıp Run'a bas. Tekrar çalıştırmak zararsızdır.

create table if not exists public.oyun_gonderileri (
  id         uuid primary key default gen_random_uuid(),
  ad         text not null check (char_length(ad) between 2 and 24),
  tur        text check (char_length(tur) <= 40),
  aciklama   text not null check (char_length(aciklama) between 5 and 200),
  takma_ad   text not null check (char_length(takma_ad) between 2 and 24),
  html       text not null check (char_length(html) between 200 and 2000000),
  durum      text not null default 'bekliyor' check (durum in ('bekliyor','onayli','reddedildi')),
  created_at timestamptz not null default now(),
  boyut      integer generated always as (char_length(html)) stored
);

create table if not exists public.yonetici (eposta text primary key);

alter table public.oyun_gonderileri enable row level security;
alter table public.yonetici enable row level security;   -- kimse doğrudan okuyamaz

create or replace function public.yonetici_mi() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.yonetici where eposta = lower(auth.jwt() ->> 'email'))
$$;

drop policy if exists gonder      on public.oyun_gonderileri;
drop policy if exists oku_onayli  on public.oyun_gonderileri;
drop policy if exists yonetici_oku on public.oyun_gonderileri;
drop policy if exists yonetici_guncelle on public.oyun_gonderileri;

-- Herkes gönderebilir, ama yalnız "bekliyor" olarak.
create policy gonder on public.oyun_gonderileri for insert to anon, authenticated
  with check (durum = 'bekliyor');
-- Herkes yalnız onaylanmış oyunları okur.
create policy oku_onayli on public.oyun_gonderileri for select to anon, authenticated
  using (durum = 'onayli');
-- Yönetici her şeyi görür ve durumu değiştirir.
create policy yonetici_oku on public.oyun_gonderileri for select to authenticated
  using (public.yonetici_mi());
create policy yonetici_guncelle on public.oyun_gonderileri for update to authenticated
  using (public.yonetici_mi()) with check (public.yonetici_mi());

grant usage on schema public to anon, authenticated;
grant select, insert on public.oyun_gonderileri to anon, authenticated;
grant update on public.oyun_gonderileri to authenticated;

-- Sonradan eklenenler: kapak resmi ve büyük kavanoz seçimi.
alter table public.oyun_gonderileri
  add column if not exists kapak_resmi text
  check (kapak_resmi is null or (kapak_resmi like 'data:image/jpeg;base64,%' and char_length(kapak_resmi) <= 80000));

create table if not exists public.site_ayari (
  anahtar text primary key,
  deger   text not null default '' check (deger = '' or deger = 'kement' or deger ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$')
);
insert into public.site_ayari (anahtar, deger) values ('one_cikan', '') on conflict do nothing;
alter table public.site_ayari enable row level security;
drop policy if exists ayar_oku on public.site_ayari;
drop policy if exists ayar_guncelle on public.site_ayari;
create policy ayar_oku on public.site_ayari for select to anon, authenticated using (true);
create policy ayar_guncelle on public.site_ayari for update to authenticated
  using (public.yonetici_mi()) with check (public.yonetici_mi());
grant select on public.site_ayari to anon, authenticated;
grant update on public.site_ayari to authenticated;
