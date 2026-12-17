-- Run this in the Supabase SQL editor. It is safe to run again, and safe to run
-- on a project that already has the schema from the challenge page.

-- 1. Tables, as given in the challenge.

create table if not exists public.listings (
  id uuid primary key default gen_random_uuid(),
  title varchar(255) not null,
  description text,
  price decimal(10, 2) not null,
  category varchar(100) not null,
  seller_email varchar(255) not null,
  image_url text,
  location varchar(255) default 'Palo Alto, CA',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid references public.listings (id) on delete cascade,
  buyer_email varchar(255) not null,
  seller_email varchar(255) not null,
  message text not null,
  created_at timestamptz default now()
);

create index if not exists idx_listings_category on public.listings (category);
create index if not exists idx_listings_created_at on public.listings (created_at desc);
create index if not exists idx_messages_listing_id on public.messages (listing_id);
create index if not exists idx_messages_seller on public.messages (lower(seller_email), created_at desc);

create or replace function public.update_updated_at_column()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists update_listings_updated_at on public.listings;
create trigger update_listings_updated_at before update on public.listings
  for each row execute function public.update_updated_at_column();

-- 2. Limits, so the database refuses anything the forms wouldn't send.

alter table public.messages alter column listing_id set not null;

alter table public.listings drop constraint if exists listings_valid;
alter table public.listings add constraint listings_valid check (
  char_length(title) <= 100 and title ~ '\S'
  and description is not null and char_length(description) <= 2000 and description ~ '\S'
  and price >= 0
  and seller_email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  and (location is null or (char_length(location) <= 80 and location ~ '\S'))
  and image_url is not null
  and image_url ~ '^https://[a-z0-9]+\.supabase\.co/storage/v1/object/public/listing-images/[0-9a-f-]{36}\.jpg$'
  -- Keep this list in step with lib/categories.ts.
  and category in (
    'vehicles', 'property-rentals', 'apparel', 'classifieds', 'electronics',
    'entertainment', 'family', 'free-stuff', 'garden-outdoor', 'hobbies',
    'home-goods', 'home-improvement', 'home-sales', 'musical-instruments',
    'office-supplies', 'pet-supplies', 'sporting-goods', 'toys-games',
    'buy-and-sell-groups'
  )
) not valid;

alter table public.messages drop constraint if exists messages_valid;
alter table public.messages add constraint messages_valid check (
  buyer_email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  and char_length(message) <= 1000 and message ~ '\S'
) not valid;

-- Fills in the seller's address from the listing, so a sender can't choose who
-- receives a message, and stops one seller being flooded.
create or replace function public.prepare_message()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  select l.seller_email into new.seller_email
  from public.listings l
  where l.id = new.listing_id;

  if not found then
    raise exception 'Listing not found' using errcode = 'foreign_key_violation';
  end if;

  if (
    select count(*) from public.messages m
    where lower(m.seller_email) = lower(new.seller_email)
      and m.created_at > now() - interval '1 hour'
  ) >= 20 then
    -- PostgREST turns PT429 into an HTTP 429 response.
    raise exception 'Too many messages to this seller' using errcode = 'PT429';
  end if;

  return new;
end;
$$;

revoke all on function public.prepare_message() from public, anon, authenticated;

drop trigger if exists prepare_message on public.messages;
create trigger prepare_message before insert on public.messages
  for each row execute function public.prepare_message();

-- 3. Access. Visitors can read and add listings. They can send messages but
-- never read them, and nothing lets them edit or delete either. The challenge's
-- version lets anyone read every message along with the buyer's email address.

alter table public.listings enable row level security;
alter table public.messages enable row level security;

revoke all on public.listings, public.messages from anon, authenticated;
grant select on public.listings to anon, authenticated;
grant insert (title, description, price, category, seller_email, image_url, location)
  on public.listings to anon, authenticated;
grant insert (listing_id, buyer_email, message) on public.messages to anon, authenticated;

drop policy if exists "Users can update their own listings" on public.listings;
drop policy if exists "Anyone can view messages" on public.messages;

drop policy if exists "Anyone can view listings" on public.listings;
create policy "Anyone can view listings" on public.listings
  for select to anon, authenticated using (true);

drop policy if exists "Anyone can create listings" on public.listings;
create policy "Anyone can create listings" on public.listings
  for insert to anon, authenticated with check (true);

drop policy if exists "Anyone can create messages" on public.messages;
create policy "Anyone can create messages" on public.messages
  for insert to anon, authenticated with check (true);

-- 4. Photos: a public bucket. The browser converts every photo to JPEG first.
-- Public files open by URL without a select policy, which would only let people
-- list everything in the bucket.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('listing-images', 'listing-images', true, 5242880, array['image/jpeg'])
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Anyone can view listing images" on storage.objects;
drop policy if exists "Anyone can upload listing images" on storage.objects;
create policy "Anyone can upload listing images" on storage.objects
  for insert to anon, authenticated
  with check (
    bucket_id = 'listing-images'
    and name ~ '^[0-9a-f-]{36}\.jpg$'
  );
