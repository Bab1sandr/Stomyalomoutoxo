create table profiles(id uuid primary key references auth.users on delete cascade, email text, role text not null default 'pending' check(role in('pending','viewer','admin')));
create table settings(id int primary key default 1 check(id=1), description text default '', logo_url text, hero_url text);
insert into settings(id) values(1);
create table seasons(id serial primary key, number int unique not null);
create table episodes(id uuid primary key default gen_random_uuid(), season_id int not null references seasons, number int not null,
 title text not null, description text default '', cover_url text, video_uid text, air_date date default current_date,
 featured boolean default false, published boolean default false, unique(season_id,number));
create function my_role() returns text language sql stable security definer set search_path=public as $$select role from profiles where id=auth.uid()$$;
create function new_user() returns trigger language plpgsql security definer set search_path=public as $$begin insert into profiles(id,email) values(new.id,new.email); return new; end$$;
create trigger on_user after insert on auth.users for each row execute function new_user();
alter table profiles enable row level security; alter table settings enable row level security;
alter table seasons enable row level security; alter table episodes enable row level security;
create policy a on profiles for select using(id=auth.uid() or my_role()='admin');
create policy b on profiles for update using(my_role()='admin');
create policy c on settings for select using(true);
create policy d on settings for update using(my_role()='admin');
create policy e on seasons for select using(true);
create policy f on seasons for all using(my_role()='admin');
create policy g on episodes for select using(my_role()='admin' or (published and my_role()='viewer'));
create policy h on episodes for all using(my_role()='admin');
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('images','images',true,10485760,'{image/jpeg,image/png,image/webp}');
create policy i on storage.objects for all using(bucket_id='images' and public.my_role()='admin') with check(bucket_id='images' and public.my_role()='admin');
