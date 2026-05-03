create extension if not exists "pgcrypto";

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  avatar_url text,
  household_size integer not null default 1 check (household_size > 0),
  daily_calorie_goal integer,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  image_url text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.categories(id),
  name text not null,
  slug text not null unique,
  description text not null default '',
  unit text not null,
  serving_size text not null,
  calories integer not null check (calories >= 0),
  protein_grams integer,
  image_url text,
  tags text[] not null default '{}',
  nutrition jsonb,
  in_stock boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.favorites (
  user_id uuid not null references public.profiles(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, product_id)
);

create table public.grocery_lists (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  color text not null default '#2F7D46',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.grocery_list_items (
  id uuid primary key default gen_random_uuid(),
  list_id uuid not null references public.grocery_lists(id) on delete cascade,
  product_id uuid references public.products(id),
  name text not null,
  quantity numeric not null default 1,
  unit text,
  calories integer,
  checked boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table public.household_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  label text not null,
  household_size integer not null default 1,
  dietary_preferences text[] not null default '{}',
  allergies text[] not null default '{}',
  calorie_goal integer,
  is_default boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.meal_plans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  goal text not null,
  period text not null,
  input jsonb not null,
  grocery_items jsonb not null,
  created_at timestamptz not null default now()
);

create table public.meal_plan_items (
  id uuid primary key default gen_random_uuid(),
  meal_plan_id uuid not null references public.meal_plans(id) on delete cascade,
  day integer not null,
  meal_type text not null,
  name text not null,
  summary text,
  prep_minutes integer,
  servings integer,
  calories_estimate integer,
  protein_grams_estimate integer,
  ingredients jsonb not null,
  steps text[] not null default '{}'
);

create index products_category_id_idx on public.products(category_id);
create index products_search_idx on public.products using gin (to_tsvector('english', name || ' ' || description));
create index grocery_lists_user_idx on public.grocery_lists(user_id);
create index household_profiles_user_idx on public.household_profiles(user_id);

alter table public.profiles enable row level security;
alter table public.favorites enable row level security;
alter table public.grocery_lists enable row level security;
alter table public.grocery_list_items enable row level security;
alter table public.household_profiles enable row level security;
alter table public.meal_plans enable row level security;
alter table public.meal_plan_items enable row level security;

create policy "Public categories are readable" on public.categories for select using (true);
create policy "Public products are readable" on public.products for select using (true);

create policy "Users manage their profile" on public.profiles
  for all using (auth.uid() = id) with check (auth.uid() = id);

create policy "Users manage own favorites" on public.favorites
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users manage own grocery lists" on public.grocery_lists
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users manage grocery list items through list ownership" on public.grocery_list_items
  for all using (
    exists (select 1 from public.grocery_lists where grocery_lists.id = grocery_list_items.list_id and grocery_lists.user_id = auth.uid())
  ) with check (
    exists (select 1 from public.grocery_lists where grocery_lists.id = grocery_list_items.list_id and grocery_lists.user_id = auth.uid())
  );

create policy "Users manage own household profiles" on public.household_profiles
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users manage own meal plans" on public.meal_plans
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users manage meal plan items through plan ownership" on public.meal_plan_items
  for all using (
    exists (select 1 from public.meal_plans where meal_plans.id = meal_plan_items.meal_plan_id and meal_plans.user_id = auth.uid())
  ) with check (
    exists (select 1 from public.meal_plans where meal_plans.id = meal_plan_items.meal_plan_id and meal_plans.user_id = auth.uid())
  );
