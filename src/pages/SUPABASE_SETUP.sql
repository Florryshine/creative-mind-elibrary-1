-- Create categories table
create table if not exists categories (
  id serial primary key,
  name text not null,
  description text,
  emoji text default '📚',
  color text default '#1a1a2e',
  accent text default '#e94560',
  drive_link text,
  created_at timestamp with time zone default now()
);

-- Create books table
create table if not exists books (
  id serial primary key,
  category_id integer references categories(id) on delete cascade,
  title text not null,
  author text,
  summary text,
  cover_url text,
  created_at timestamp with time zone default now()
);

-- Allow public read
alter table categories enable row level security;
alter table books enable row level security;

create policy "Public can read categories" on categories for select using (true);
create policy "Public can read books" on books for select using (true);
create policy "Auth users can do everything on categories" on categories for all using (auth.role() = 'authenticated');
create policy "Auth users can do everything on books" on books for all using (auth.role() = 'authenticated');

-- Create storage bucket for book covers
insert into storage.buckets (id, name, public) values ('book-covers', 'book-covers', true)
on conflict do nothing;

create policy "Public can view covers" on storage.objects for select using (bucket_id = 'book-covers');
create policy "Auth users can upload covers" on storage.objects for insert with check (bucket_id = 'book-covers' and auth.role() = 'authenticated');
create policy "Auth users can update covers" on storage.objects for update using (bucket_id = 'book-covers' and auth.role() = 'authenticated');
create policy "Auth users can delete covers" on storage.objects for delete using (bucket_id = 'book-covers' and auth.role() = 'authenticated');
